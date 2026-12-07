<?php

/* ==========================================================
   CUSTOMER SIGN UP: checks the form, then sends a 5-digit code.
   The account is saved only after the code is correct
   (see AuthController::verifyOtp).
========================================================== */

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

class RegisterController extends Controller
{
    // TEST key. Same key as AuthController. Replace before going live.
    private const RECAPTCHA_SECRET_KEY = '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe';

    private const DEV_SHOW_OTP = true;
    private const OTP_EXPIRY_SECONDS = 300;

    public function register(Request $request): JsonResponse
    {
        $fullName  = trim((string) $request->input('fullName', ''));
        $email     = strtolower(trim((string) $request->input('email', '')));
        $contactNo = preg_replace('/[\s-]/', '', (string) $request->input('contactNo', ''));
        $password  = (string) $request->input('password', '');
        $confirm   = (string) $request->input('confirmPassword', '');
        $captcha   = (string) $request->input('captcha', '');

        if (!$this->verifyRecaptcha($captcha, $request->ip())) {
            return response()->json(['success' => false, 'message' => 'reCAPTCHA check failed. Please try again.'], 400);
        }

        if ($fullName === '' || $email === '' || $password === '' || $confirm === '') {
            return response()->json(['success' => false, 'message' => 'Please complete all required fields.'], 400);
        }

        if (mb_strlen($fullName) < 2) {
            return response()->json(['success' => false, 'message' => 'Please enter your full name.'], 400);
        }

        if (!preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/', $email)) {
            return response()->json(['success' => false, 'message' => 'Please enter a valid email address.'], 400);
        }

        if ($contactNo === '' || !preg_match('/^(09\d{9}|\+639\d{9})$/', $contactNo)) {
            return response()->json(['success' => false, 'message' => 'Please enter a valid Philippine mobile number (needed for the verification code).'], 400);
        }

        if (strlen($password) < 8) {
            return response()->json(['success' => false, 'message' => 'Password must contain at least 8 characters.'], 400);
        }

        if ($password !== $confirm) {
            return response()->json(['success' => false, 'message' => 'Passwords do not match.'], 400);
        }

        // Email must not already exist (customer OR admin)
        $exists = DB::table('tblcustomer')->where('email', $email)->exists()
            || DB::table('tbladmin')->where('email', $email)->exists();

        if ($exists) {
            return response()->json(['success' => false, 'message' => 'This email address is already registered.'], 409);
        }

        // Make the 5-digit code. The account is saved ONLY after the code is correct.
        $code = (string) random_int(10000, 99999);

        $request->session()->put('pending_login', [
            'purpose'       => 'signup',
            'role'          => 'customer',
            'user_id'       => 0,
            'fullname'      => $fullName,
            'email'         => $email,
            'contact_no'    => $contactNo,
            'password_hash' => password_hash($password, PASSWORD_DEFAULT),
            'code_hash'     => password_hash($code, PASSWORD_DEFAULT),
            'expires_at'    => time() + self::OTP_EXPIRY_SECONDS,
            'attempts'      => 0,
        ]);

        // SMS placeholder: connect a real SMS provider later
        $response = [
            'success'      => true,
            'step'         => 'otp',
            'masked_phone' => $this->maskPhone($contactNo),
        ];

        if (self::DEV_SHOW_OTP) {
            $response['dev_code'] = $code;
        }

        return response()->json($response);
    }

    private function verifyRecaptcha(string $token, ?string $ip): bool
    {
        if ($token === '') {
            return false;
        }

        try {
            $response = Http::asForm()->timeout(10)->post('https://www.google.com/recaptcha/api/siteverify', [
                'secret'   => self::RECAPTCHA_SECRET_KEY,
                'response' => $token,
                'remoteip' => $ip,
            ]);

            return $response->json('success') === true;
        } catch (\Throwable $e) {
            return false;
        }
    }

    private function maskPhone(string $phone): string
    {
        $digits = preg_replace('/\D/', '', $phone);

        if (strlen($digits) < 6) {
            return '****';
        }

        return substr($digits, 0, 4) . str_repeat('*', strlen($digits) - 6) . substr($digits, -2);
    }
}
