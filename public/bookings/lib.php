<?php
/**
 * Shared by save-booking.php and the private bookings page.
 * The database details and the page password belong only in SETTINGS_FILE, one level above the
 * public folder. Never put them here: this repository is public.
 */
declare(strict_types=1);

const SETTINGS_FILE = __DIR__ . '/../../bookings-settings.txt';
const KEEP_MONTHS = 12;      // requests are deleted this long after the preferred date (see the privacy page)
const MIN_PASSWORD = 12;
const STATUSES = ['new' => 'New', 'confirmed' => 'Confirmed', 'done' => 'Done', 'cancelled' => 'Cancelled'];

date_default_timezone_set('Africa/Johannesburg');
ini_set('display_errors', '0');

/** Reads "name: value" lines, so a password may contain any character. */
function settings(): array {
    $found = [];
    foreach (preg_split('/\R/', (string) @file_get_contents(SETTINGS_FILE)) ?: [] as $row) {
        $row = preg_replace('/^\xEF\xBB\xBF/', '', $row) ?? $row;
        $parts = explode(':', $row, 2);
        if (count($parts) === 2) $found[strtolower(trim($parts[0]))] = trim($parts[1]);
    }
    return $found;
}

function db(array $settings): PDO {
    $db = new PDO(
        'mysql:host=' . (($settings['database host'] ?? '') ?: 'localhost') . ';dbname=' . ($settings['database name'] ?? '') . ';charset=utf8mb4',
        $settings['database user'] ?? '',
        $settings['database password'] ?? '',
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false, PDO::ATTR_TIMEOUT => 5]
    );
    $db->exec("CREATE TABLE IF NOT EXISTS booking_requests (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        ref CHAR(36) NOT NULL UNIQUE,
        created_at DATETIME NOT NULL,
        status VARCHAR(12) NOT NULL DEFAULT 'new',
        treatment VARCHAR(160) NOT NULL,
        price VARCHAR(20) NOT NULL,
        preferred_date DATE NOT NULL,
        preferred_time CHAR(5) NOT NULL,
        name VARCHAR(100) NOT NULL,
        phone VARCHAR(24) NOT NULL,
        email VARCHAR(120) NOT NULL,
        address VARCHAR(200) NOT NULL,
        has_notes TINYINT NOT NULL DEFAULT 0,
        INDEX (preferred_date), INDEX (created_at)
    ) DEFAULT CHARSET=utf8mb4");
    $db->prepare('DELETE FROM booking_requests WHERE preferred_date < ?')->execute([date('Y-m-d', (int) strtotime('-' . KEEP_MONTHS . ' months'))]);
    return $db;
}

/** Counts recent tries from one visitor in a small temporary file that holds only times. */
function tries(string $what, int $window): array {
    $file = sys_get_temp_dir() . "/mwt-$what-" . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? '')) . '.json';
    $times = json_decode((string) @file_get_contents($file), true);
    $times = array_values(array_filter(is_array($times) ? $times : [], fn($t) => is_int($t) && $t > time() - $window));
    return [$file, $times];
}

function addTry(string $file, array $times): void {
    $times[] = time();
    @file_put_contents($file, json_encode($times), LOCK_EX);
}
