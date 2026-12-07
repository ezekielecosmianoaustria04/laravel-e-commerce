<?php

/* ==========================================================
   CONTINUE AS GUEST: browsing only. Guests cannot book.
   The server stores role = 'guest' so booking pages can refuse them.
========================================================== */

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class GuestController extends Controller
{
    public function guest(Request $request): JsonResponse
    {
        $request->session()->regenerate();

        $request->session()->put('auth', [
            'role'       => 'guest',
            'id'         => 0,
            'name'       => 'Guest',
            'email'      => '',
            'contact_no' => '',
        ]);
        $request->session()->forget('pending_login');

        return response()->json(['success' => true]);
    }
}
