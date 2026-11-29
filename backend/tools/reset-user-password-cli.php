<?php
// CLI ONLY: php reset-user-password-cli.php <email> <new-password>
// Web se block hai (security). Example:
//   C:\xampp\php\php.exe backend\tools\reset-user-password-cli.php admin@stayfix.com admin123
if (php_sapi_name() !== 'cli') {
    http_response_code(403);
    echo json_encode(['message' => 'CLI only']);
    exit;
}
require_once __DIR__ . '/../config/db.php';

$email = $argv[1] ?? '';
$newPassword = $argv[2] ?? '';
if (!$email || !$newPassword) {
    echo "Usage: php reset-user-password-cli.php <email> <new-password>\n";
    exit(1);
}
$user = findOne($manager, $DB_NAME, 'users', ['email' => $email]);
if (!$user) {
    echo "User not found: $email\n";
    exit(1);
}
updateById($manager, $DB_NAME, 'users', $user['_id'], ['password' => password_hash($newPassword, PASSWORD_BCRYPT)]);
echo "Password updated for $email ({$user['role']})\n";
