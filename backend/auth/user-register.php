<?php
require_once __DIR__ . '/../config/db.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendJson(['message' => 'Method not allowed'], 405);

$d = jsonInput();
$fullName = trim($d['fullName'] ?? '');
$email = trim($d['email'] ?? '');
$mobileNumber = trim($d['mobileNumber'] ?? '');
$roomNumber = trim($d['roomNumber'] ?? '');
$hostelName = trim($d['hostelName'] ?? '');
$password = $d['password'] ?? '';
$role = $d['role'] ?? 'Student';
$adminSecretKey = $d['adminSecretKey'] ?? '';

if (!$fullName || !$email || !$mobileNumber || !$password) sendJson(['message' => 'All fields are required.'], 400);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) sendJson(['message' => 'Invalid email.'], 400);
if (!in_array($role, ['Student', 'Admin'])) $role = 'Student';

if ($role === 'Admin') {
    $MASTER_KEY = 'STAYFIX@ADMIN#2026';
    if ($adminSecretKey !== $MASTER_KEY) sendJson(['message' => 'Invalid Admin Secret Key! Access Denied.'], 403);
    $roomNumber = 'N/A';
    $hostelName = 'Management Office';
}
if (!$roomNumber || !$hostelName) sendJson(['message' => 'Room and hostel are required.'], 400);

$existing = findOne($manager, $DB_NAME, 'users', ['email' => $email]);
if ($existing) sendJson(['message' => 'User already exists with this email.'], 400);

$hashed = password_hash($password, PASSWORD_BCRYPT);
$id = insertOne($manager, $DB_NAME, 'users', [
    'fullName' => $fullName,
    'email' => $email,
    'mobileNumber' => $mobileNumber,
    'roomNumber' => $roomNumber,
    'hostelName' => $hostelName,
    'password' => $hashed,
    'role' => $role,
]);

sendJson(['message' => "$role registered successfully!", 'id' => $id], 201);
