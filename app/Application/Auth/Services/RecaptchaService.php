<?php

declare(strict_types=1);

namespace App\Application\Auth\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

/**
 * RecaptchaService — validates Google reCAPTCHA v3 tokens server-side.
 *
 * Usage:
 *   $this->recaptcha->validate($token, 'login');
 */
class RecaptchaService
{
    private const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';

    public function validate(string $token, string $action = 'login'): void
    {
        $secretKey = config('services.recaptcha.secret_key');
        $minScore   = (float) config('services.recaptcha.min_score', 0.5);

        if (!$secretKey) {
            Log::warning('[reCAPTCHA] Secret key not configured — skipping validation.');
            return;
        }

        $response = Http::asForm()->post(self::VERIFY_URL, [
            'secret'   => $secretKey,
            'response' => $token,
        ]);

        if (!$response->successful()) {
            throw new \DomainException('reCAPTCHA verification request failed.');
        }

        $data = $response->json();

        if (!($data['success'] ?? false)) {
            throw new \DomainException('reCAPTCHA verification failed: ' . implode(', ', $data['error-codes'] ?? []));
        }

        if (isset($data['action']) && $data['action'] !== $action) {
            throw new \DomainException("reCAPTCHA action mismatch: expected [{$action}].");
        }

        if (($data['score'] ?? 0) < $minScore) {
            throw new \DomainException("reCAPTCHA score too low: {$data['score']}.");
        }
    }
}
