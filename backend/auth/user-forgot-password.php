<?php
require_once __DIR__ . '/../config/db.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendJson(['message' => 'Method not allowed'], 405);
$d = jsonInput();
$fullName = trim($d['fullName'] ?? '');
$email = trim($d['email'] ?? '');
$mobileNumber = trim($d['mobileNumber'] ?? '');
$newPassword = $d['newPassword'] ?? '';
if (!$fullName || !$email || !$mobileNumber || !$newPassword) sendJson(['message' => 'All fields required.'], 400);

$user = findOne($manager, $DB_NAME, 'users', ['email' => $email, 'fullName' => $fullName, 'mobileNumber' => $mobileNumber]);
if (!$user) sendJson(['message' => 'Provided details do not match any existing records.'], 404);

$hashed = password_hash($newPassword, PASSWORD_BCRYPT);
updateById($manager, $DB_NAME, 'users', $user['_id'], ['password' => $hashed]);
sendJson(['message' => 'Password has been updated successfully.'], 200);
