<?php
/** Private page that lists the booking requests. It needs the page password from the settings file. */
declare(strict_types=1);
require __DIR__ . '/lib.php';

const LOGIN_LIMIT = 8;      // wrong passwords
const LOGIN_WINDOW = 900;   // per this many seconds, from one visitor
const IDLE = 7200;          // signed out after this many seconds without use

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: same-origin');

function h($value): string { return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }

function page(string $title, string $body): void {
    echo '<!doctype html><html lang="en-ZA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>' . h($title) . ' | Mobile Wellness Touch</title><link rel="icon" href="/favicon.png"><link rel="stylesheet" href="/bookings/page.css"></head><body><main>' . $body . '</main></body></html>';
    exit;
}

function back(string $query = ''): void { header('Location: /bookings/' . $query, true, 303); exit; }

$settings = settings();
$password = $settings['page password'] ?? '';
if (strlen($password) < MIN_PASSWORD) {
    http_response_code(503);
    page('Bookings', '<h1>Almost ready</h1><p>The settings file is missing, or its page password is shorter than ' . MIN_PASSWORD . ' characters.</p>');
}

session_name('mwt_bookings');
session_set_cookie_params(['path' => '/bookings/', 'httponly' => true, 'samesite' => 'Strict', 'secure' => ($_SERVER['HTTPS'] ?? 'off') !== 'off' && ($_SERVER['HTTPS'] ?? '') !== '']);
ini_set('session.use_strict_mode', '1');
session_start();

// Changing the page password signs everyone out.
$pass = hash('sha256', $password);
$in = hash_equals($pass, (string) ($_SESSION['pass'] ?? '')) && ($_SESSION['seen'] ?? 0) > time() - IDLE;
$post = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';
$do = is_string($_POST['do'] ?? null) ? $_POST['do'] : '';

if (!$in) {
    $error = '';
    if ($post && $do === 'login') {
        [$file, $times] = tries('login', LOGIN_WINDOW);
        $typed = is_string($_POST['password'] ?? null) ? $_POST['password'] : '';
        if (count($times) >= LOGIN_LIMIT) $error = 'Too many tries. Wait 15 minutes and try again.';
        elseif (hash_equals($password, $typed)) {
            session_regenerate_id(true);
            $_SESSION = ['pass' => $pass, 'seen' => time(), 'token' => bin2hex(random_bytes(16))];
            back();
        } else { addTry($file, $times); $error = 'That password is not right.'; }
    }
    page('Sign in', '<form method="post" class="login"><h1>Bookings</h1><p>This page is private.</p>'
        . ($error ? '<p class="error" role="alert">' . h($error) . '</p>' : '')
        . '<label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required autofocus><button name="do" value="login">Sign in</button></form>');
}
$_SESSION['seen'] = time();
$token = $_SESSION['token'];

if ($post && !hash_equals($token, is_string($_POST['token'] ?? null) ? $_POST['token'] : '')) {
    http_response_code(403);
    page('Try again', '<h1>Please try again</h1><p>The page was open too long. <a href="/bookings/">Back to bookings</a></p>');
}
if ($post && $do === 'logout') { $_SESSION = []; session_destroy(); back(); }

$filter = is_string($_GET['show'] ?? null) && isset(STATUSES[$_GET['show']]) ? $_GET['show'] : '';
$query = $filter ? "?show=$filter" : '';

try {
    $db = db($settings);
    if ($post) {
        $id = (int) ($_POST['id'] ?? 0);
        if ($do === 'status' && is_string($_POST['status'] ?? null) && isset(STATUSES[$_POST['status']])) {
            $db->prepare('UPDATE booking_requests SET status = ? WHERE id = ?')->execute([$_POST['status'], $id]);
        } elseif ($do === 'delete') {
            $db->prepare('DELETE FROM booking_requests WHERE id = ?')->execute([$id]);
        }
        back($query);
    }
    $counts = $db->query('SELECT status, COUNT(*) FROM booking_requests GROUP BY status')->fetchAll(PDO::FETCH_KEY_PAIR);
    $list = $db->prepare('SELECT * FROM booking_requests' . ($filter ? ' WHERE status = ?' : '') . ' ORDER BY created_at DESC, id DESC LIMIT 500');
    $list->execute($filter ? [$filter] : []);
    $rows = $list->fetchAll();
} catch (Throwable $e) {
    error_log('bookings page: ' . get_class($e) . ' ' . $e->getCode());
    http_response_code(503);
    page('Bookings', '<h1>The database did not answer</h1><p>Check the database name, user and password in the settings file.</p>');
}

$hidden = '<input type="hidden" name="token" value="' . h($token) . '">';
$html = '<header><h1>Bookings</h1><form method="post">' . $hidden . '<button class="line" name="do" value="logout">Sign out</button></form></header><nav aria-label="Filter">';
foreach (['' => 'All'] + STATUSES as $key => $label) {
    $n = $key === '' ? array_sum($counts) : ($counts[$key] ?? 0);
    $html .= '<a href="/bookings/' . ($key === '' ? '' : "?show=$key") . '"' . ($key === $filter ? ' aria-current="page"' : '') . '>' . h($label) . ' ' . (int) $n . '</a>';
}
$html .= '</nav>';
if (!$rows) $html .= '<p class="empty">No requests here yet.</p>';
foreach ($rows as $r) {
    $digits = preg_replace('/\D/', '', $r['phone']) ?? '';
    $intl = $digits !== '' && $digits[0] === '0' ? '27' . substr($digits, 1) : $digits;
    $options = '';
    foreach (STATUSES as $key => $label) $options .= '<option value="' . $key . '"' . ($key === $r['status'] ? ' selected' : '') . '>' . $label . '</option>';
    $id = (int) $r['id'];
    $html .= '<article><div class="top"><h2>' . h($r['name']) . '</h2><span class="tag ' . h($r['status']) . '">' . h(STATUSES[$r['status']] ?? $r['status']) . '</span></div>'
        . '<p class="when">' . h(date('l j F Y', (int) strtotime($r['preferred_date']))) . ' at ' . h($r['preferred_time']) . '</p>'
        . '<p>' . h($r['treatment']) . ', ' . h($r['price']) . '<br>' . h($r['address']) . '</p>'
        . '<p class="contact"><a href="https://wa.me/' . h($intl) . '" target="_blank" rel="noopener noreferrer">WhatsApp ' . h($r['phone']) . '</a> <a href="mailto:' . h($r['email']) . '">' . h($r['email']) . '</a></p>'
        . ($r['has_notes'] ? '<p class="hint">The client also wrote extra information. It is only in their WhatsApp message.</p>' : '')
        . '<p class="hint">Received ' . h(date('j M Y, H:i', (int) strtotime($r['created_at']))) . '</p>'
        . '<div class="actions"><form method="post" action="/bookings/' . h($query) . '">' . $hidden . '<input type="hidden" name="id" value="' . $id . '"><label for="s' . $id . '">Status</label><select id="s' . $id . '" name="status">' . $options . '</select><button name="do" value="status">Save</button></form>'
        . '<details><summary>Delete</summary><form method="post" action="/bookings/' . h($query) . '">' . $hidden . '<input type="hidden" name="id" value="' . $id . '"><span>This cannot be undone.</span><button class="danger" name="do" value="delete">Delete for good</button></form></details></div></article>';
}
page('Bookings', $html);
