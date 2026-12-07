<?php

/* ==========================================================
   ADMIN ONLY: lets the request continue only if the logged-in
   user is an admin. Anyone else gets a 403.
========================================================== */

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminOnly
{
    public function handle(Request $request, Closure $next): Response
    {
        $auth = $request->session()->get('auth');

        if (!$auth || ($auth['role'] ?? '') !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Admins only. Please log in as admin.',
            ], 403);
        }

        return $next($request);
    }
}
