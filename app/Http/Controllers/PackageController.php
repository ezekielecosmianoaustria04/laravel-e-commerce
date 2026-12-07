<?php

/* ==========================================================
   TRAVEL PACKAGES: list, public list, save (add/edit),
   turn on/off, and delete.
   Admin-only routes are protected by the 'admin' middleware.
   Pictures are saved in tour_management/uploads/packages
   so the existing pages can still show them.
========================================================== */

namespace App\Http\Controllers;

use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class PackageController extends Controller
{
    private const CATEGORIES = ['Tour Only', 'Customized Trip', 'Local Destination', 'Beyond the Philippines'];
    private const MAX_PICS = 10;
    private const MAX_PIC_BYTES = 5 * 1024 * 1024;
    private const PIC_TYPES = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];

    /* Pictures live in public/uploads/packages, next to the website pages */
    private function frontendRoot(): string
    {
        return base_path('public') . DIRECTORY_SEPARATOR;
    }

    /* ---------- LIST (admin): every package ---------- */
    public function list(): JsonResponse
    {
        $rows = DB::table('tbltravelpackage as p')
            ->leftJoin('tblcountry as c', 'c.id', '=', 'p.country_id')
            ->select('p.id', 'p.category', 'p.name', 'p.location', 'p.country_id',
                     'c.name as country_name', 'p.price', 'p.description', 'p.is_enabled')
            ->orderByDesc('p.id')
            ->get();

        return response()->json(['success' => true, 'packages' => $this->buildPackages($rows, true)]);
    }

    /* ---------- PUBLIC LIST: only ENABLED packages, optional ?category= ---------- */
    public function publicList(Request $request): JsonResponse
    {
        $category = trim((string) $request->query('category', ''));

        $query = DB::table('tbltravelpackage as p')
            ->leftJoin('tblcountry as c', 'c.id', '=', 'p.country_id')
            ->select('p.id', 'p.category', 'p.name', 'p.location', 'p.price', 'p.description',
                     'p.country_id', 'c.name as country_name')
            ->where('p.is_enabled', 1);

        if ($category !== '') {
            $query->where('p.category', $category);
        }

        $rows = $query->orderBy('c.name')->orderBy('p.name')->get();

        return response()->json(['success' => true, 'packages' => $this->buildPackages($rows, false)]);
    }

    /* Adds inclusions, exclusions, itinerary, and pictures to each package */
    private function buildPackages(Collection $rows, bool $admin): array
    {
        $ids = $rows->pluck('id')->all();

        if (!$ids) {
            return [];
        }

        $inc  = DB::table('tblpackage_inclusion')->whereIn('package_id', $ids)->orderBy('sort_order')->orderBy('id')->get()->groupBy('package_id');
        $exc  = DB::table('tblpackage_exclusion')->whereIn('package_id', $ids)->orderBy('sort_order')->orderBy('id')->get()->groupBy('package_id');
        $its  = DB::table('tblpackage_itinerary')->whereIn('package_id', $ids)->orderBy('day_number')->orderBy('id')->get()->groupBy('package_id');
        $imgs = DB::table('tblpackage_image')->whereIn('package_id', $ids)->orderBy('sort_order')->orderBy('id')->get()->groupBy('package_id');

        return $rows->map(function ($p) use ($inc, $exc, $its, $imgs, $admin) {
            $pid = $p->id;

            $itinerary = ($its[$pid] ?? collect())->map(fn ($r) => [
                'day'         => (int) $r->day_number,
                'title'       => $r->title,
                'description' => (string) $r->description,
            ])->values()->all();

            $package = [
                'id'           => (int) $p->id,
                'category'     => $p->category,
                'name'         => $p->name,
                'location'     => (string) $p->location,
                'country_name' => (string) ($p->country_name ?? ''),
                'price'        => (float) $p->price,
                'description'  => (string) $p->description,
                'inclusions'   => ($inc[$pid] ?? collect())->pluck('item')->values()->all(),
                'exclusions'   => ($exc[$pid] ?? collect())->pluck('item')->values()->all(),
                'itinerary'    => $itinerary,
                'images'       => ($imgs[$pid] ?? collect())->map(fn ($r) => [
                    'id'  => (int) $r->id,
                    'url' => $r->file_path,
                ])->values()->all(),
            ];

            if ($admin) {
                $package['country_id'] = $p->country_id === null ? null : (int) $p->country_id;
                $package['enabled']    = (bool) $p->is_enabled;
            } else {
                $days = count($itinerary);
                $package['days']   = $days;
                $package['nights'] = max($days - 1, 0);
            }

            return $package;
        })->values()->all();
    }

    /* ---------- SAVE (admin): add a new package or update one ---------- */
    public function save(Request $request): JsonResponse
    {
        /* 1. Basic fields */
        $id          = (int) $request->input('id', 0);
        $category    = (string) $request->input('category', '');
        $name        = trim((string) $request->input('name', ''));
        $price       = (float) $request->input('price', -1);
        $description = trim((string) $request->input('description', ''));
        $countryId   = (int) $request->input('country_id', 0);
        $location    = trim((string) $request->input('location', ''));
        $inclusions  = $this->cleanList($request->input('inclusions', []));
        $exclusions  = $this->cleanList($request->input('exclusions', []));
        $keepIds     = array_map('intval', (array) $request->input('keep_image_ids', []));

        if (!in_array($category, self::CATEGORIES, true)) {
            return $this->fail('Please choose a valid category.', 400);
        }
        if (mb_strlen($name) < 2 || mb_strlen($name) > 150) {
            return $this->fail('Package name must be 2 to 150 characters.', 400);
        }
        if ($price < 0) {
            return $this->fail('Price cannot be negative.', 400);
        }
        if ($description === '') {
            return $this->fail('Please enter the description.', 400);
        }

        // Beyond the Philippines needs a country; the others need a destination name
        if ($category === 'Beyond the Philippines') {
            if (!DB::table('tblcountry')->where('id', $countryId)->exists()) {
                return $this->fail('Please choose a country.', 400);
            }
            $location = '';
        } else {
            $countryId = 0;
            if (mb_strlen($location) < 2) {
                return $this->fail('Please enter the destination.', 400);
            }
        }

        /* 2. Itinerary: titles and details come as two lists */
        $itTitles = (array) $request->input('itinerary_title', []);
        $itDescs  = (array) $request->input('itinerary_desc', []);
        $itinerary = [];

        foreach ($itTitles as $i => $title) {
            $title = trim((string) $title);
            $desc  = trim((string) ($itDescs[$i] ?? ''));

            if ($title === '' && $desc === '') {
                continue;
            }
            if ($title === '') {
                return $this->fail('Every itinerary day needs a title.', 400);
            }

            $itinerary[] = [
                'day'         => count($itinerary) + 1,
                'title'       => mb_substr($title, 0, 150),
                'description' => $desc,
            ];
        }

        /* 3. Pictures: check type and size */
        $newFiles = [];
        $uploaded = $request->file('pics', []);
        $uploaded = is_array($uploaded) ? $uploaded : [$uploaded];

        foreach (array_filter($uploaded) as $file) {
            if (!$file->isValid()) {
                return $this->fail('A picture failed to upload. Please try again.', 400);
            }
            if ($file->getSize() > self::MAX_PIC_BYTES) {
                return $this->fail('Each picture must be 5 MB or smaller.', 400);
            }

            $ext = self::PIC_TYPES[$file->getMimeType()] ?? null;
            if ($ext === null) {
                return $this->fail('Only JPG, PNG, or WEBP pictures are allowed.', 400);
            }

            $newFiles[] = ['file' => $file, 'ext' => $ext];
        }

        /* 4. Check the picture count BEFORE saving anything */
        $keptCount = 0;
        $oldImages = collect();

        if ($id > 0) {
            $oldImages = DB::table('tblpackage_image')->where('package_id', $id)->get();
            $keptCount = $oldImages->whereIn('id', $keepIds)->count();
        }

        if ($keptCount + count($newFiles) > self::MAX_PICS) {
            return $this->fail('You can attach up to 10 pictures per package.', 400);
        }
        if ($keptCount + count($newFiles) === 0) {
            return $this->fail('Please attach at least one picture.', 400);
        }

        $uploadDir = $this->frontendRoot() . 'uploads' . DIRECTORY_SEPARATOR . 'packages';

        if ($newFiles && !is_dir($uploadDir) && !@mkdir($uploadDir, 0775, true)) {
            return $this->fail('Cannot create the folder ' . $uploadDir . '. Create it manually, then try again.', 500);
        }
        if ($newFiles && !is_writable($uploadDir)) {
            return $this->fail('The folder ' . $uploadDir . ' is read-only. Right-click it > Properties > uncheck Read-only, then try again.', 500);
        }

        /* 5. Save everything in ONE transaction */
        $savedPaths  = [];   // new files, deleted again if the save fails
        $removedFiles = [];  // old files, deleted only after a successful save

        DB::beginTransaction();

        try {
            $fields = [
                'category'    => $category,
                'name'        => $name,
                'location'    => $location,
                'country_id'  => $countryId ?: null,
                'price'       => $price,
                'description' => $description,
            ];

            if ($id > 0) {
                $exists = DB::table('tbltravelpackage')->where('id', $id)->exists();
                if (!$exists) {
                    DB::rollBack();
                    return $this->fail('That package no longer exists.', 404);
                }
                DB::table('tbltravelpackage')->where('id', $id)->update($fields);
            } else {
                $id = (int) DB::table('tbltravelpackage')->insertGetId($fields + ['is_enabled' => 1]);
            }

            // Rewrite the lists (delete, then insert)
            DB::table('tblpackage_inclusion')->where('package_id', $id)->delete();
            DB::table('tblpackage_exclusion')->where('package_id', $id)->delete();
            DB::table('tblpackage_itinerary')->where('package_id', $id)->delete();

            foreach ($inclusions as $n => $item) {
                DB::table('tblpackage_inclusion')->insert(['package_id' => $id, 'item' => $item, 'sort_order' => $n]);
            }
            foreach ($exclusions as $n => $item) {
                DB::table('tblpackage_exclusion')->insert(['package_id' => $id, 'item' => $item, 'sort_order' => $n]);
            }
            foreach ($itinerary as $day) {
                DB::table('tblpackage_itinerary')->insert([
                    'package_id'  => $id,
                    'day_number'  => $day['day'],
                    'title'       => $day['title'],
                    'description' => $day['description'],
                ]);
            }

            // Pictures: remove the ones the admin unchecked
            foreach ($oldImages as $img) {
                if (in_array((int) $img->id, $keepIds, true)) {
                    continue;
                }
                DB::table('tblpackage_image')->where('id', $img->id)->delete();
                $removedFiles[] = $this->frontendRoot() . $img->file_path;
            }

            // Save the new pictures
            $order = $keptCount;
            foreach ($newFiles as $f) {
                $fileName = bin2hex(random_bytes(8)) . '.' . $f['ext'];
                $f['file']->move($uploadDir, $fileName);
                $savedPaths[] = $uploadDir . DIRECTORY_SEPARATOR . $fileName;

                DB::table('tblpackage_image')->insert([
                    'package_id' => $id,
                    'file_path'  => 'uploads/packages/' . $fileName,
                    'sort_order' => $order++,
                ]);
            }

            DB::commit();
        } catch (\Throwable $e) {
            DB::rollBack();
            foreach ($savedPaths as $p) {
                @unlink($p);
            }

            $message = $e instanceof QueryException
                ? 'Database error. Please try again.'
                : 'Could not save the pictures. ' . $e->getMessage();

            return $this->fail($message, 500);
        }

        foreach ($removedFiles as $p) {
            if (is_file($p)) {
                @unlink($p);
            }
        }

        return response()->json(['success' => true, 'id' => $id, 'message' => 'Package saved.']);
    }

    /* ---------- TOGGLE (admin): turn a package ON or OFF ---------- */
    public function toggle(Request $request): JsonResponse
    {
        $id = (int) $request->input('id', 0);

        if ($id <= 0) {
            return $this->fail('Missing package id.', 400);
        }

        $updated = DB::table('tbltravelpackage')->where('id', $id)->update(['is_enabled' => DB::raw('1 - is_enabled')]);

        if ($updated === 0) {
            return $this->fail('Package not found.', 404);
        }

        $enabled = (bool) DB::table('tbltravelpackage')->where('id', $id)->value('is_enabled');

        return response()->json(['success' => true, 'enabled' => $enabled]);
    }

    /* ---------- DELETE (admin): remove the package and its picture files ---------- */
    public function destroy(Request $request): JsonResponse
    {
        $id = (int) $request->input('id', 0);

        if ($id <= 0) {
            return $this->fail('Missing package id.', 400);
        }

        $paths = DB::table('tblpackage_image')->where('package_id', $id)->pluck('file_path');

        $deleted = DB::table('tbltravelpackage')->where('id', $id)->delete();

        if ($deleted === 0) {
            return $this->fail('Package not found.', 404);
        }

        foreach ($paths as $p) {
            $file = $this->frontendRoot() . $p;
            if (is_file($file)) {
                @unlink($file);
            }
        }

        return response()->json(['success' => true, 'message' => 'Package deleted.']);
    }

    private function cleanList($values): array
    {
        if (!is_array($values)) {
            return [];
        }

        $out = [];
        foreach ($values as $v) {
            $v = trim((string) $v);
            if ($v !== '') {
                $out[] = mb_substr($v, 0, 255);
            }
        }

        return $out;
    }

    private function fail(string $message, int $status): JsonResponse
    {
        return response()->json(['success' => false, 'message' => $message], $status);
    }
}
