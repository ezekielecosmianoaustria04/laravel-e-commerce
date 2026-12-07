<?php

/* ==========================================================
   AUTH: login, OTP, session check, and logout.
   Same rules as the old PHP files (login.php, verify_otp.php,
   resend_otp.php, session.php, logout.php).
========================================================== */

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

class AuthController extends Controller
{
    // TEST key (always passes). Replace with your real key before going live.
    private const RECAPTCHA_SECRET_KEY = '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe';

    // SET TO false BEFORE GOING LIVE
    private const DEV_SHOW_OTP = true;

    private const OTP_EXPIRY_SECONDS = 300; // 5 minutes
    private const OTP_MAX_ATTEMPTS = 3;

    /* STEP 1: reCAPTCHA, email, and password. Then a 5-digit code is made. */
    public function login(Request $request): JsonResponse
    {
        $email    = strtolower(trim((string) $request->input('email', '')));
        $password = (string) $request->input('password', '');
        $captcha  = (string) $request->input('captcha', '');

        if (!$this->verifyRecaptcha($captcha, $request->ip())) {
            return response()->json(['success' => false, 'message' => 'reCAPTCHA check failed. Please try again.'], 400);
        }

        if ($email === '' || $password === '') {
            return response()->json(['success' => false, 'message' => 'Please enter your email address and password.'], 400);
        }

        // Look for an admin first
        $role = 'admin';
        $user = DB::table('tbladmin')->where('email', $email)->first();

        // If not an admin, look for a customer
        if (!$user) {
            $role = 'customer';
            $user = DB::table('tblcustomer')->where('email', $email)->first();
        }

        if (!$user || !password_verify($password, $user->password_hash)) {
            return response()->json(['success' => false, 'message' => 'Invalid email address or password.'], 401);
        }

        if ($role === 'customer' && $user->status !== 'active') {
            return response()->json(['success' => false, 'message' => 'Your account is inactive. Please contact the administrator.'], 403);
        }

        $code  = (string) random_int(10000, 99999);
        $phone = (string) ($user->contact_no ?? '');

        $request->session()->put('pending_login', [
            'purpose'    => 'login',
            'role'       => $role,
            'user_id'    => (int) $user->id,
            'fullname'   => $user->fullname,
            'email'      => $user->email,
            'contact_no' => $phone,
            'code_hash'  => password_hash($code, PASSWORD_DEFAULT),
            'expires_at' => time() + self::OTP_EXPIRY_SECONDS,
            'attempts'   => 0,
        ]);

        $this->sendSmsCode($phone, $code);

        $response = [
            'success'      => true,
            'step'         => 'otp',
            'masked_phone' => $this->maskPhone($phone),
        ];

        if (self::DEV_SHOW_OTP) {
            $response['dev_code'] = $code;
        }

        return response()->json($response);
    }

    /* STEP 2: check the 5-digit code. Then log in (or finish sign-up). */
    public function verifyOtp(Request $request): JsonResponse
    {
        $code = preg_replace('/\D/', '', (string) $request->input('code', ''));
        $p    = $request->session()->get('pending_login');

        if (!$p) {
            return response()->json(['success' => false, 'restart' => true, 'message' => 'Your login session has expired. Please log in again.'], 400);
        }

        if (time() > $p['expires_at']) {
            $request->session()->forget('pending_login');
            return response()->json(['success' => false, 'message' => 'This code has expired. Please request a new one.'], 400);
        }

        if (strlen($code) !== 5) {
            return response()->json(['success' => false, 'message' => 'Please enter the 5-digit code.'], 400);
        }

        // Wrong code: count the attempt
        if (!password_verify($code, $p['code_hash'])) {
            $p['attempts']++;
            $left = self::OTP_MAX_ATTEMPTS - $p['attempts'];

            if ($left <= 0) {
                $request->session()->forget('pending_login');
                return response()->json(['success' => false, 'restart' => true, 'message' => 'Too many incorrect attempts. Please log in again.'], 429);
            }

            $request->session()->put('pending_login', $p);
            return response()->json(['success' => false, 'message' => "Incorrect code. $left attempt(s) left."], 400);
        }

        // Correct code for SIGN UP: save the account, do not log in
        if (($p['purpose'] ?? 'login') === 'signup') {
            try {
                DB::table('tblcustomer')->insert([
                    'fullname'      => $p['fullname'],
                    'email'         => $p['email'],
                    'contact_no'    => $p['contact_no'],
                    'password_hash' => $p['password_hash'],
                    'status'        => 'active',
                ]);
            } catch (\Throwable $e) {
                $request->session()->forget('pending_login');
                return response()->json(['success' => false, 'restart' => true, 'message' => 'This email address is already registered.'], 409);
            }

            $request->session()->forget('pending_login');
            return response()->json(['success' => true, 'signup_done' => true, 'message' => 'Account created successfully! You may now log in.']);
        }

        // Correct code for LOG IN
        $request->session()->regenerate();

        $request->session()->put('auth', [
            'role'       => $p['role'],
            'id'         => $p['user_id'],
            'name'       => $p['fullname'],
            'email'      => $p['email'],
            'contact_no' => $p['contact_no'],
        ]);
        $request->session()->forget('pending_login');

        return response()->json([
            'success'    => true,
            'role'       => $p['role'],
            'name'       => $p['fullname'],
            'email'      => $p['email'],
            'contact_no' => $p['contact_no'],
            'redirect'   => $p['role'] === 'admin' ? 'admin.html' : 'index.html',
        ]);
    }

    /* Makes a new 5-digit code for the login that is waiting for one */
    public function resendOtp(Request $request): JsonResponse
    {
        $p = $request->session()->get('pending_login');

        if (!$p) {
            return response()->json(['success' => false, 'message' => 'Your login session has expired. Please log in again.'], 400);
        }

        $code = (string) random_int(10000, 99999);

        $p['code_hash']  = password_hash($code, PASSWORD_DEFAULT);
        $p['expires_at'] = time() + self::OTP_EXPIRY_SECONDS;
        $p['attempts']   = 0;
        $request->session()->put('pending_login', $p);

        $this->sendSmsCode($p['contact_no'], $code);

        $response = ['success' => true, 'masked_phone' => $this->maskPhone($p['contact_no'])];

        if (self::DEV_SHOW_OTP) {
            $response['dev_code'] = $code;
        }

        return response()->json($response);
    }

    /* Tells a page who is logged in */
    public function session(Request $request): JsonResponse
    {
        $auth = $request->session()->get('auth');

        if (!$auth) {
            return response()->json(['logged_in' => false]);
        }

        return response()->json([
            'logged_in'  => true,
            'role'       => $auth['role'],
            'name'       => $auth['name'],
            'email'      => $auth['email'],
            'contact_no' => $auth['contact_no'],
        ]);
    }

    /* Logs out: erases the session on the server */
    public function logout(Request $request): JsonResponse
    {
        $request->session()->flush();
        $request->session()->regenerate();

        return response()->json(['success' => true]);
    }

    /* Ask Google if the reCAPTCHA checkbox was really completed */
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

    /* Hide most of a phone number, like 0917****567 */
    private function maskPhone(string $phone): string
    {
        $digits = preg_replace('/\D/', '', $phone);

        if (strlen($digits) < 6) {
            return '****';
        }

        return substr($digits, 0, 4) . str_repeat('*', strlen($digits) - 6) . substr($digits, -2);
    }

    /* SMS placeholder: connect a real SMS provider here later */
    private function sendSmsCode(string $phone, string $code): bool
    {
        // TODO: call your SMS provider API here.
        return true;
    }
}
