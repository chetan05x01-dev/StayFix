<?php
// DB setup seeder: unique email index + default admin
// Run: C:\xampp\php\php.exe backend\tools\database-seeder.php
//   OR  http://localhost/stayfix-new/backend/tools/database-seeder.php
require_once __DIR__ . '/../config/db.php';

if (php_sapi_name() !== 'cli') {
    header('Content-Type: application/json');
}

// Ensure indexes (unique email)
try {
    $cmd = new MongoDB\Driver\Command([
        'createIndexes' => 'users',
        'indexes' => [[ 'key' => ['email' => 1], 'name' => 'email_unique', 'unique' => true ]]
    ]);
    $manager->executeCommand($DB_NAME, $cmd);
} catch (Exception $e) { /* index may already exist */ }

// Default admin (admin@stayfix.com / admin123)
$admin = findOne($manager, $DB_NAME, 'users', ['email' => 'admin@stayfix.com']);
if (!$admin) {
    insertOne($manager, $DB_NAME, 'users', [
        'fullName' => 'StayFix Admin',
        'email' => 'admin@stayfix.com',
        'mobileNumber' => '9999999999',
        'roomNumber' => 'N/A',
        'hostelName' => 'Management Office',
        'password' => password_hash('admin123', PASSWORD_BCRYPT),
        'role' => 'Admin',
    ]);
    $msg = 'Default admin created: admin@stayfix.com / admin123';
} else {
    $msg = 'Admin already exists';
}

$result = ['message' => $msg, 'masterAdminKey' => 'STAYFIX@ADMIN#2026', 'db' => $DB_NAME];
if (php_sapi_name() !== 'cli') {
    echo json_encode($result);
} else {
    echo $msg . PHP_EOL . 'Master key: STAYFIX@ADMIN#2026' . PHP_EOL;
}
