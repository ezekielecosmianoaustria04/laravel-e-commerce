<?php

/* ==========================================================
   DATA VIEWER (admin only): shows the rows stored in each table.
   Read-only. Only the tables listed below can be viewed, and
   password hashes are never sent.
========================================================== */

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class DataController extends Controller
{
    private const TABLES = [
        'tbladmin',
        'tblcustomer',
        'tblcountry',
        'tbltravelpackage',
        'tblpackage_inclusion',
        'tblpackage_exclusion',
        'tblpackage_itinerary',
        'tblpackage_image',
        'tblhotel',
        'tblhotel_room',
        'tblhotel_amenity',
        'tblhotel_image',
        'tblbooking',
        'tblbooking_guest',
        'tblpayment',
    ];

    // Never sent to the browser
    private const HIDDEN_COLUMNS = ['password_hash', 'code_hash'];

    private const ROW_LIMIT = 500;

    /* GET: every table with its number of rows */
    public function tables(): JsonResponse
    {
        $list = [];

        foreach (self::TABLES as $table) {
            if (!Schema::hasTable($table)) {
                continue;
            }
            $list[] = [
                'name'  => $table,
                'count' => DB::table($table)->count(),
            ];
        }

        return response()->json(['success' => true, 'tables' => $list]);
    }

    /* GET: columns and rows of one table */
    public function show(string $table): JsonResponse
    {
        if (!in_array($table, self::TABLES, true) || !Schema::hasTable($table)) {
            return response()->json(['success' => false, 'message' => 'Table not found.'], 404);
        }

        $columns = array_values(array_diff(Schema::getColumnListing($table), self::HIDDEN_COLUMNS));

        $query = DB::table($table)->select($columns);

        if (in_array('id', $columns, true)) {
            $query->orderByDesc('id');
        }

        $rows = $query->limit(self::ROW_LIMIT)->get()->map(fn ($r) => (array) $r)->values();

        return response()->json([
            'success' => true,
            'table'   => $table,
            'columns' => $columns,
            'rows'    => $rows,
        ]);
    }
}
