<?php
/**
 * Saves a booking request from the contact page in the private database.
 * The client's extra notes can hold health details, so they are never sent here: only whether there were any.
 */
declare(strict_types=1);
require __DIR__ . '/bookings/lib.php';

const LIMIT = 10;         // requests
const WINDOW = 600;       // per this many seconds, from one visitor
const DAY_LIMIT = 300;    // from all visitors, so a robot cannot fill the database

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function reply(int $status, bool $ok, string $error = ''): void {
    http_response_code($status);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

/** One line of plain text. */
function line(string $key, int $max): string {
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || !mb_check_encoding($value, 'UTF-8')) return '';
    $value = preg_replace('/\p{Cc}+/u', ' ', $value) ?? '';
    return mb_substr(trim(preg_replace('/ {2,}/', ' ', $value) ?? ''), 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); reply(405, false, 'method'); }

// Only this website's own form may post here.
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
$from = strtolower((string) parse_url($origin, PHP_URL_HOST));
$port = parse_url($origin, PHP_URL_PORT);
if ($origin === '' || $from . ($port ? ":$port" : '') !== strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''))) reply(403, false, 'origin');

// A hidden box that people never see. If it is filled in, a robot did it.
if (line('leave_blank', 100) !== '') reply(200, true);

[$file, $times] = tries('save', WINDOW);
if (count($times) >= LIMIT) reply(429, false, 'busy');

$new = [
    'ref' => strtolower(line('ref', 36)),
    'created_at' => date('Y-m-d H:i:s'),
    'treatment' => line('treatment', 160),
    'price' => line('price', 20),
    'preferred_date' => line('day', 10),
    'preferred_time' => line('time', 5),
    'name' => line('name', 100),
    'phone' => line('phone', 24),
    'email' => line('email', 120),
    'address' => line('address', 200),
    'has_notes' => line('has_notes', 1) === '1' ? 1 : 0,
];
$day = DateTime::createFromFormat('!Y-m-d', $new['preferred_date']);
$valid = preg_match('/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/', $new['ref'])
    && $day && $day->format('Y-m-d') === $new['preferred_date']
    && $day >= new DateTime('yesterday') && $day <= new DateTime('+2 years')
    && preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $new['preferred_time'])
    && $new['treatment'] !== '' && $new['price'] !== ''
    && mb_strlen($new['name']) >= 2
    && preg_match('/^\+?[\d\s().-]{8,24}$/', $new['phone'])
    && filter_var($new['email'], FILTER_VALIDATE_EMAIL)
    && mb_strlen($new['address']) >= 3;
if (!$valid) reply(422, false, 'invalid');

addTry($file, $times);
try {
    $db = db(settings());
    $today = $db->prepare('SELECT COUNT(*) FROM booking_requests WHERE created_at > ?');
    $today->execute([date('Y-m-d H:i:s', time() - 86400)]);
    if ((int) $today->fetchColumn() >= DAY_LIMIT) reply(429, false, 'busy');

    // Sending the same form again after "Edit details" corrects the request, until you have dealt with it.
    $change = [];
    foreach (array_keys($new) as $k) if ($k !== 'ref' && $k !== 'created_at') $change[] = "$k = IF(status = 'new', VALUES($k), $k)";
    $save = $db->prepare('INSERT INTO booking_requests (' . implode(', ', array_keys($new)) . ') VALUES (:' . implode(', :', array_keys($new)) . ')
        ON DUPLICATE KEY UPDATE ' . implode(', ', $change));
    $save->execute($new);
} catch (Throwable $e) {
    // Only the kind of fault goes to the server's private log, never the client's details.
    error_log('save-booking: ' . get_class($e) . ' ' . $e->getCode());
    reply(503, false, 'database');
}
reply(200, true);
