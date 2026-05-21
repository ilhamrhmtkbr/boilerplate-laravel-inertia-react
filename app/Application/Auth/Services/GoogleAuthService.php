<?php

declare(strict_types=1);

namespace App\Application\Auth\Services;

use Illuminate\Support\Facades\Http;

/**
 * GoogleAuthService — validates Google ID tokens via tokeninfo endpoint.
 *
 * Returns payload array: sub, email, name, picture.
 *
 * Usage:
 *   $payload = $this->googleAuth->validateIdToken($idToken);
 *   // $payload['sub'], $payload['email'], $payload['name'], $payload['picture']
 */
class GoogleAuthService
{
    private const TOKEN_INFO_URL = 'https://oauth2.googleapis.com/tokeninfo';

    public function validateIdToken(string $idToken): array
    {
        $clientId = config('services.google.client_id');

        if (!$clientId) {
            throw new \DomainException('Google client ID not configured.');
        }

        $response = Http::get(self::TOKEN_INFO_URL, ['id_token' => $idToken]);

        if (!$response->successful()) {
            throw new \DomainException('Failed to verify Google ID token.');
        }

        $payload = $response->json();

        if (($payload['aud'] ?? '') !== $clientId) {
            throw new \DomainException('Google ID token audience mismatch.');
        }

        if (($payload['exp'] ?? 0) < time()) {
            throw new \DomainException('Google ID token has expired.');
        }

        return [
            'sub'     => $payload['sub'],
            'email'   => $payload['email'],
            'name'    => $payload['name']    ?? '',
            'picture' => $payload['picture'] ?? '',
        ];
    }
}
