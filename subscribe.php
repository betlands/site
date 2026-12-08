<?php

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $statusCode, array $payload): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function sendBrevoRequest(string $url, string $payload, string $brevoApiKey): array
{
    if (function_exists('curl_init')) {
        $curl = curl_init($url);

        curl_setopt_array($curl, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $payload,
            CURLOPT_HTTPHEADER => [
                'accept: application/json',
                'content-type: application/json',
                'api-key: ' . $brevoApiKey,
            ],
            CURLOPT_TIMEOUT => 15,
        ]);

        $response = curl_exec($curl);
        $statusCode = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
        $error = curl_errno($curl) ? curl_error($curl) : '';

        curl_close($curl);

        return [
            'statusCode' => $statusCode,
            'response' => $response === false ? '' : $response,
            'error' => $error,
            'transport' => 'curl',
        ];
    }

    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => implode("\r\n", [
                'Accept: application/json',
                'Content-Type: application/json',
                'api-key: ' . $brevoApiKey,
            ]),
            'content' => $payload,
            'timeout' => 15,
            'ignore_errors' => true,
        ],
    ]);

    $response = @file_get_contents($url, false, $context);
    $statusCode = 0;

    if (!empty($http_response_header) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $matches)) {
        $statusCode = (int) $matches[1];
    }

    return [
        'statusCode' => $statusCode,
        'response' => $response === false ? '' : $response,
        'error' => $response === false ? 'HTTP request failed.' : '',
        'transport' => 'stream',
    ];
}

function buildWelcomePayload(string $email)
{
    $htmlContent = '<!doctype html><html><body style="margin:0;padding:0;background:#111111;font-family:Arial,sans-serif;color:#f5e6c8;line-height:1.7;"><div style="max-width:760px;margin:0 auto;padding:28px 20px 36px;">';

    $htmlContent .= '<div style="border-radius:18px;overflow:hidden;margin:0 0 28px;">';
    $htmlContent .= '<img src="https://betlands.io/assets/news_betlands_header.png" alt="BetLands land sale banner" style="width:100%;max-width:760px;display:block;border:0;">';
    $htmlContent .= '</div>';

    $htmlContent .= '<p style="margin:0 0 18px;color:#f6e7c4;">You’re now on the <strong>BetLands Early Access list</strong>, which means you’ll be among the first to receive important information about the upcoming land sale.</p>';
    $htmlContent .= '<div style="margin:0 0 18px;padding:16px 18px;border-radius:16px;border:1px solid rgba(216,179,95,0.42);background:rgba(10,10,10,0.62);text-align:center;">';
    $htmlContent .= '<p style="margin:0;color:#f4d48a;font-size:14px;line-height:1.3;letter-spacing:0.18em;text-transform:uppercase;"><strong>The BetLands presale is coming soon</strong></p>';
    $htmlContent .= '</div>';
    $htmlContent .= '<p style="margin:0 0 18px;color:#f6e7c4;">We’ll send you the details that matter most as they’re revealed — including <strong>sale dates, land availability, pricing, world previews, token updates and early community rewards</strong>.</p>';
    $htmlContent .= '<p style="margin:0 0 18px;color:#f6e7c4;">BetLands is building a persistent MMORPG world where land ownership plays a central role in production, construction, trade and the game’s evolving economy.</p>';
    $htmlContent .= '<p style="margin:0 0 18px;color:#f6e7c4;"><strong>No spam. No pointless updates.</strong></p>';
    $htmlContent .= '<p style="margin:0 0 18px;color:#f6e7c4;">Only the information you need to prepare for the land sale and follow the development of BetLands.</p>';
    $htmlContent .= '<p style="margin:0 0 18px;color:#f6e7c4;"><strong>Welcome to BetLands</strong></p>';
    $htmlContent .= '<p style="margin:0;color:#f6e7c4;"><strong>The BetLands Team</strong></p>';
    $htmlContent .= '</div></body></html>';

    $payload = [
        'sender' => [
            'name' => 'BetLands News',
            'email' => 'news@betlands.io',
        ],
        'to' => [
            [
                'email' => $email,
            ],
        ],
        'replyTo' => [
            'email' => 'contact@betlands.io',
            'name' => 'BetLands',
        ],
        'subject' => 'Welcome to BetLands Early Access',
        'htmlContent' => $htmlContent,
        'textContent' => "The BetLands presale is coming soon.\n\nYou’re now on the BetLands Early Access list, which means you’ll be among the first to receive important information about the upcoming land sale.\n\nWe’ll send you the details that matter most as they’re revealed — including sale dates, land availability, pricing, purchasing instructions, world previews and early community rewards.\n\nBetLands is building a persistent MMORPG world where land ownership plays a central role in production, construction, trade and the game’s evolving economy.\n\nNo spam. No pointless updates.\n\nOnly the information you need to prepare for the land sale and follow the development of BetLands.\n\nWelcome to BetLands\n\nThe BetLands Team",
    ];

    $encoded = json_encode($payload, JSON_UNESCAPED_UNICODE);

    return $encoded === false ? false : $encoded;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, [
        'success' => false,
        'message' => 'Method not allowed.',
    ]);
}

$data = json_decode(file_get_contents('php://input'), true);

if (!is_array($data)) {
    respond(400, [
        'success' => false,
        'message' => 'Unable to subscribe right now. Please try again shortly.',
    ]);
}

$email = trim((string) ($data['email'] ?? ''));
$website = trim((string) ($data['bl_hp_9f3k'] ?? ''));

if ($website !== '') {
    respond(200, [
        'success' => true,
        'message' => 'Welcome to BetLands',
    ]);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, [
        'success' => false,
        'message' => 'Please enter a valid email address.',
    ]);
}

$brevoApiKey = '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';
$listId = 3;

$contactPayload = json_encode([
    'email' => $email,
    'listIds' => [$listId],
    'updateEnabled' => true,
], JSON_UNESCAPED_UNICODE);

if ($contactPayload === false) {
    respond(500, [
        'success' => false,
        'message' => 'Unable to subscribe right now. Please try again shortly.',
    ]);
}

$contactResult = sendBrevoRequest('https://api.brevo.com/v3/contacts', $contactPayload, $brevoApiKey);

if ($contactResult['statusCode'] < 200 || $contactResult['statusCode'] >= 300) {
    error_log('Brevo API error. HTTP ' . $contactResult['statusCode'] . ' via ' . $contactResult['transport'] . ': ' . ($contactResult['error'] !== '' ? $contactResult['error'] : $contactResult['response']));

    $decodedResponse = json_decode((string) $contactResult['response'], true);

    if (is_array($decodedResponse) && !empty($decodedResponse['message'])) {
        error_log('Brevo response message: ' . $decodedResponse['message']);
    }

    if ($contactResult['statusCode'] === 429) {
        respond(429, [
            'success' => false,
            'message' => 'Unable to subscribe right now. Please try again shortly.',
        ]);
    }

    if (($contactResult['statusCode'] === 400 || $contactResult['statusCode'] === 409) && is_array($decodedResponse)) {
        $brevoMessage = strtolower((string) ($decodedResponse['message'] ?? ''));

        if (strpos($brevoMessage, 'already exist') !== false || strpos($brevoMessage, 'already exists') !== false) {
            $welcomePayload = buildWelcomePayload($email);

            if ($welcomePayload === false) {
                respond(500, [
                    'success' => false,
                    'message' => 'We added your email, but the welcome email could not be prepared right now. Please try again shortly.',
                ]);
            }

            $welcomeResult = sendBrevoRequest('https://api.brevo.com/v3/smtp/email', $welcomePayload, $brevoApiKey);

            if ($welcomeResult['statusCode'] >= 200 && $welcomeResult['statusCode'] < 300) {
                respond(200, [
                    'success' => true,
                    'message' => 'Welcome to BetLands',
                ]);
            }

            error_log('Brevo welcome email error. HTTP ' . $welcomeResult['statusCode'] . ' via ' . $welcomeResult['transport'] . ': ' . ($welcomeResult['error'] !== '' ? $welcomeResult['error'] : $welcomeResult['response']));

            respond(500, [
                'success' => false,
                'message' => 'We added your email, but the welcome email could not be sent right now. Please try again shortly.',
            ]);
        }
    }

    respond(500, [
        'success' => false,
        'message' => 'Unable to subscribe right now. Please try again shortly.',
    ]);
}

$welcomePayload = buildWelcomePayload($email);

if ($welcomePayload === false) {
    respond(500, [
        'success' => false,
        'message' => 'We added your email, but the welcome email could not be prepared right now. Please try again shortly.',
    ]);
}

$welcomeResult = sendBrevoRequest('https://api.brevo.com/v3/smtp/email', $welcomePayload, $brevoApiKey);

if ($welcomeResult['statusCode'] >= 200 && $welcomeResult['statusCode'] < 300) {
    respond(200, [
        'success' => true,
        'message' => 'Welcome to BetLands',
    ]);
}

error_log('Brevo welcome email error. HTTP ' . $welcomeResult['statusCode'] . ' via ' . $welcomeResult['transport'] . ': ' . ($welcomeResult['error'] !== '' ? $welcomeResult['error'] : $welcomeResult['response']));

respond(500, [
    'success' => false,
    'message' => 'We added your email, but the welcome email could not be sent right now. Please try again shortly.',
]);

