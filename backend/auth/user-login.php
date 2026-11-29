<?php
require_once __DIR__ . '/../config/db.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendJson(['message' => 'Method not allowed'], 405);

$d = jsonInput();
$email = trim($d['email'] ?? '');
$password = $d['password'] ?? '';
if (!$email || !$password) sendJson(['message' => 'Please fill in all fields.'], 400);

$user = findOne($manager, $DB_NAME, 'users', ['email' => $email]);
if (!$user) sendJson(['message' => 'Account not found. Please register first.'], 404);
if (!password_verify($password, $user['password'])) sendJson(['message' => 'Invalid email or password.'], 400);

unset($user['password']);
sendJson(['message' => 'Login successful!', 'user' => $user], 200);
