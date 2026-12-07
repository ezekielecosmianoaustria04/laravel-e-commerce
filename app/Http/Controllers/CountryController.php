<?php

/* ==========================================================
   COUNTRIES: list (anyone) and add / rename (admin only).
   The admin check is done by the 'admin' middleware in routes/web.php.
========================================================== */

namespace App\Http\Controllers;

use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;

class CountryController extends Controller
{
    /* GET: list all countries (anyone) */
    public function index(): JsonResponse
    {
        $countries = DB::table('tblcountry')
            ->select('id', 'name')
            ->orderBy('name')
            ->get();

        return response()->json([
            'success'   => true,
            'countries' => $countries,
        ]);
    }

    /* POST: add or rename a country (admin only) */
    public function store(Request $request): JsonResponse
    {
        $action = (string) $request->input('action', '');
        $name   = trim((string) $request->input('name', ''));

        if (mb_strlen($name) < 2 || mb_strlen($name) > 100) {
            return response()->json(['success' => false, 'message' => 'Country name must be 2 to 100 characters.'], 400);
        }

        try {
            if ($action === 'add') {
                $id = DB::table('tblcountry')->insertGetId(['name' => $name]);

                return response()->json(['success' => true, 'id' => (int) $id, 'message' => 'Country added.']);
            }

            if ($action === 'rename') {
                $id = (int) $request->input('id', 0);

                if ($id <= 0) {
                    return response()->json(['success' => false, 'message' => 'Missing country id.'], 400);
                }

                DB::table('tblcountry')->where('id', $id)->update(['name' => $name]);

                return response()->json(['success' => true, 'message' => 'Country updated.']);
            }
        } catch (QueryException $e) {
            return response()->json(['success' => false, 'message' => 'That country name already exists.'], 409);
        }

        return response()->json(['success' => false, 'message' => 'Unknown action.'], 400);
    }
}
