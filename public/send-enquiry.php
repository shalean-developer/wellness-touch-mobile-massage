<?php
/**
 * Emails a booking enquiry from the contact page to the business.
 * It stores no enquiry. It sends through Resend when the server has a key in KEY_FILE, one level
 * above the public folder, and through the server's own mail service when it does not.
 * The key belongs only in that file. Never put it here: this repository is public.
 */
declare(strict_types=1);

const MAIL_TO = 'info@mobilewellnesstouch.co.za';
const MAIL_FROM = 'website@mobilewellnesstouch.co.za';
const RESEND_URL = 'https://api.resend.com/emails';
const KEY_FILE = __DIR__ . '/../resend-key.txt';
const LIMIT = 5;          // enquiries
const WINDOW = 600;       // per this many seconds, from one visitor

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function reply(int $status, bool $ok, string $error = ''): void {
    http_response_code($status);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

/** One line of plain text: no control characters, so nothing can add an email header. */
function line(string $key, int $max): string {
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || !mb_check_encoding($value, 'UTF-8')) return '';
    $value = preg_replace('/\p{Cc}+/u', ' ', $value) ?? '';
    return mb_substr(trim(preg_replace('/ {2,}/', ' ', $value) ?? ''), 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); reply(405, false, 'method'); }

// Only this website's own form may post here.
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
$host = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
$from = strtolower((string) parse_url($origin, PHP_URL_HOST));
$port = parse_url($origin, PHP_URL_PORT);
if ($origin === '' || $from . ($port ? ":$port" : '') !== $host) reply(403, false, 'origin');

// A hidden box that people never see. If it is filled in, a robot did it.
if (line('leave_blank', 100) !== '') reply(200, true);

$file = sys_get_temp_dir() . '/mwt-' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? '')) . '.json';
$now = time();
$recent = json_decode((string) @file_get_contents($file), true);
$recent = array_values(array_filter(is_array($recent) ? $recent : [], fn($t) => is_int($t) && $t > $now - WINDOW));
if (count($recent) >= LIMIT) reply(429, false, 'busy');

$name = line('name', 100);
$phone = line('phone', 24);
$email = line('email', 120);
$treatment = line('treatment', 160);
$price = line('price', 20);
$date = line('date', 60);
$time = line('time', 5);
$address = line('address', 200);
$notes = line('notes', 600);

$valid = mb_strlen($name) >= 2
    && preg_match('/^\+?[\d\s().-]{8,24}$/', $phone)
    && filter_var($email, FILTER_VALIDATE_EMAIL)
    && $treatment !== '' && $date !== ''
    && preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $time)
    && mb_strlen($address) >= 3;
if (!$valid) reply(422, false, 'invalid');

$body = implode("\r\n", array_filter([
    'New booking enquiry from the website',
    '',
    "Massage: $treatment",
    "Listed price: $price",
    "Preferred date: $date",
    "Preferred time: $time",
    '',
    "Name: $name",
    "Phone: $phone",
    "Email: $email",
    "Address/suburb: $address",
    $notes !== '' ? "Additional information: $notes" : null,
    '',
    'Reply to this email to answer the client directly.',
    'This is an enquiry. The client has been told that it is not confirmed until you reply.',
], fn($l) => $l !== null));

$subject = "Booking enquiry: $name, $date $time";

function sendWithResend(string $key, string $subject, string $body, string $replyTo): bool {
    $curl = curl_init(RESEND_URL);
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_HTTPHEADER => ["Authorization: Bearer $key", 'Content-Type: application/json', 'User-Agent: mobilewellnesstouch-website/1.0'],
        CURLOPT_POSTFIELDS => json_encode([
            'from' => 'Mobile Wellness Touch website <' . MAIL_FROM . '>',
            'to' => [MAIL_TO],
            'reply_to' => $replyTo,
            'subject' => $subject,
            'text' => $body,
        ]),
    ]);
    $answer = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    if ($status >= 200 && $status < 300) return true;
    // The reason goes to the server's private error log, without the key or the client's details.
    $reason = json_decode((string) $answer, true);
    error_log('send-enquiry: Resend refused, status ' . $status . ' ' . (is_array($reason) ? (string) ($reason['name'] ?? '') : curl_error($curl)));
    return false;
}

function sendWithServer(string $subject, string $body, string $replyTo): bool {
    if (!function_exists('mail')) return false;
    return @mail(MAIL_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', chunk_split(base64_encode($body)), [
        'From' => 'Mobile Wellness Touch website <' . MAIL_TO . '>',
        'Reply-To' => $replyTo,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ], '-f' . MAIL_TO);
}

$key = trim((string) @file_get_contents(KEY_FILE));
if ($key !== '' && function_exists('curl_init')) {
    if (!sendWithResend($key, $subject, $body, $email)) reply(502, false, 'resend');
} elseif (!sendWithServer($subject, $body, $email)) {
    reply(502, false, $key === '' ? 'no-key' : 'no-curl');
}

$recent[] = $now;
@file_put_contents($file, json_encode($recent), LOCK_EX);
reply(200, true);
