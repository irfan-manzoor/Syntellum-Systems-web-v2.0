<?php
/**
 * Syntellum Systems - Hardened Production Contact Endpoint
 * Hostinger Premium (LiteSpeed / Apache)
 * Recipient: info@syntellum.si
 *
 * Security controls:
 * - Strict POST-only & field allowlist
 * - Length bounds & multibyte-safe sanitization
 * - CR/LF removal & header-safe MIME encoding
 * - Honeypot + minimum submission dwell check
 * - Per-IP sliding-window rate limiting stored outside web root when available
 * - Generic client error responses + server-side error_log()
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

function respond(int $status, bool $ok, string $message, array $errors = []): void {
    http_response_code($status);
    $payload = ['success' => $ok, 'message' => $message];
    if (!empty($errors)) {
        $payload['errors'] = $errors;
    }
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Method not allowed.');
}

// Reject oversized payloads early (max 32 KB)
$contentLength = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 32768) {
    respond(413, false, 'Request payload is too large.');
}

// Same-origin check when Origin header is present
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $allowedHosts = ['syntellum.si', 'www.syntellum.si'];
    $originHost = parse_url($origin, PHP_URL_HOST);
    if (!is_string($originHost) || !in_array(strtolower($originHost), $allowedHosts, true)) {
        respond(403, false, 'Invalid request origin.');
    }
}

// Simple per-IP file-based rate limiting (max 5 submissions per 15 minutes)
$clientIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$ipHash = hash('sha256', 'syntellum_rl_' . $clientIp);
$rateDir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'syntellum_contact_rl';
if (!is_dir($rateDir)) {
    @mkdir($rateDir, 0700, true);
}
$rateFile = $rateDir . DIRECTORY_SEPARATOR . $ipHash . '.json';
$now = time();
$windowSeconds = 900;
$maxRequests = 5;

if (is_dir($rateDir) && is_writable($rateDir)) {
    $fp = @fopen($rateFile, 'c+');
    if ($fp && @flock($fp, LOCK_EX)) {
        $rawState = stream_get_contents($fp);
        $timestamps = [];
        if ($rawState) {
            $decoded = json_decode($rawState, true);
            if (is_array($decoded)) {
                $timestamps = array_values(array_filter(
                    $decoded,
                    static fn($ts): bool => is_int($ts) && ($now - $ts) < $windowSeconds
                ));
            }
        }
        if (count($timestamps) >= $maxRequests) {
            @flock($fp, LOCK_UN);
            @fclose($fp);
            respond(429, false, 'Too many enquiries submitted recently. Please wait a few minutes or email info@syntellum.si directly.');
        }
        $timestamps[] = $now;
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($timestamps));
        @flock($fp, LOCK_UN);
        @fclose($fp);
    }
}

// Decode JSON or form-encoded body
$rawInput = file_get_contents('php://input', false, null, 0, 32769);
if ($rawInput === false || strlen($rawInput) > 32768) {
    respond(413, false, 'Request payload is too large.');
}

$data = [];
if ($rawInput !== '') {
    $decoded = json_decode($rawInput, true);
    if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
        $data = $decoded;
    }
}
if (empty($data) && !empty($_POST)) {
    $data = $_POST;
}

// Strict field allowlist
$allowedKeys = ['name', 'email', 'company', 'role', 'interest', 'message', 'hp_field', 'form_started_at'];
$sanitized = [];
foreach ($allowedKeys as $key) {
    $sanitized[$key] = isset($data[$key]) && is_scalar($data[$key]) ? (string)$data[$key] : '';
}

// Honeypot check (silent success to deter bots)
if (trim($sanitized['hp_field']) !== '') {
    respond(200, true, 'Thank you. Your enquiry has been received.');
}

// Minimum dwell time check (2 seconds) when timestamp provided
$startedAt = (int)$sanitized['form_started_at'];
if ($startedAt > 0 && ($now - $startedAt) < 2) {
    respond(422, false, 'Please review your enquiry and try submitting again.');
}

function cleanSingleLine(string $value): string {
    $value = str_replace(["\r", "\n", "\0", "\t"], ' ', strip_tags($value));
    return trim(preg_replace('/\s+/', ' ', $value) ?? '');
}

$name = cleanSingleLine($sanitized['name']);
$email = trim(str_replace(["\r", "\n", "\0"], '', $sanitized['email']));
$company = cleanSingleLine($sanitized['company']);
$role = cleanSingleLine($sanitized['role']);
$interest = cleanSingleLine($sanitized['interest']);
$message = trim(str_replace("\0", '', strip_tags($sanitized['message'])));

$allowedInterests = [
    'AI Consultancy — Strategy, Readiness & Architecture',
    'AI Engineering — LLM, RAG & Agentic Systems',
    'AI Engineering — Data Foundations & Integration',
    'AI Engineering — Evaluation, Deployment & LLMOps',
    'Both Consultancy & Engineering',
    'General Business Enquiry',
];
if (!in_array($interest, $allowedInterests, true)) {
    $interest = 'General Business Enquiry';
}

$errors = [];

if (mb_strlen($name) < 2 || mb_strlen($name) > 120) {
    $errors['name'] = 'Please enter your full name (2 to 120 characters).';
}
if ($email === '' || mb_strlen($email) > 180 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid business email address.';
}
if (mb_strlen($company) < 2 || mb_strlen($company) > 150) {
    $errors['company'] = 'Please enter your organisation name.';
}
if (mb_strlen($role) > 120) {
    $errors['role'] = 'Role or position must be 120 characters or fewer.';
}
if (mb_strlen($message) < 15 || mb_strlen($message) > 4000) {
    $errors['message'] = 'Please outline your challenge (15 to 4,000 characters).';
}

if (!empty($errors)) {
    respond(422, false, 'Please review the highlighted fields and try again.', $errors);
}

$to = 'info@syntellum.si';
$fromAddress = 'noreply@syntellum.si';

// Encode subject safely (RFC 2047 UTF-8) and strip any CR/LF
$rawSubject = sprintf('Syntellum Enquiry: %s (%s)', mb_substr($name, 0, 50), mb_substr($company, 0, 50));
$rawSubject = str_replace(["\r", "\n"], ' ', $rawSubject);
$subject = '=?UTF-8?B?' . base64_encode($rawSubject) . '?=';

$safeReplyName = preg_replace('/[^\p{L}\p{N} .,\'-]/u', '', $name) ?? 'Enquirer';
$encodedReplyName = '=?UTF-8?B?' . base64_encode(mb_substr($safeReplyName, 0, 80)) . '?=';

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: Syntellum Systems Website <' . $fromAddress . '>',
    'Reply-To: ' . $encodedReplyName . ' <' . $email . '>',
    'X-Mailer: Syntellum-Contact/3.0',
];

$bodyLines = [
    'SYNTELLUM SYSTEMS — NEW BUSINESS ENQUIRY',
    '------------------------------------------------------------',
    'Submitted (UTC): ' . gmdate('Y-m-d H:i:s'),
    'Name:            ' . $name,
    'Email:           ' . $email,
    'Organisation:    ' . $company,
    'Role:            ' . ($role !== '' ? $role : 'Not provided'),
    'Practice / Area: ' . $interest,
    '------------------------------------------------------------',
    '',
    $message,
    '',
    '------------------------------------------------------------',
    'Sent via https://syntellum.si/contact',
];

$emailBody = implode("\r\n", $bodyLines);
$sent = @mail($to, $subject, $emailBody, implode("\r\n", $headers), '-f' . $fromAddress);

if ($sent) {
    respond(
        200,
        true,
        'Thank you for reaching out to Syntellum Systems. We have received your enquiry and will respond directly.'
    );
}

error_log('[syntellum-contact] mail() failed for enquiry from ' . $email);
respond(
    500,
    false,
    'We could not deliver your enquiry right now. Please email info@syntellum.si directly.'
);
