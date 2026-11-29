<?php
require_once __DIR__ . '/../config/db.php';
// GET ?id= -> single profile, PUT ?id= -> update profile
$method = $_SERVER['REQUEST_METHOD'];
$id = $_GET['id'] ?? '';
if (!$id) sendJson(['message' => 'Missing id'], 400);

if ($method === 'GET') {
    $user = findOne($manager, $DB_NAME, 'users', ['_id' => oid($id)]);
    if (!$user) sendJson(['message' => 'User not found'], 404);
    unset($user['password']);
    sendJson($user, 200);
}

if ($method === 'PUT') {
    $d = jsonInput();
    $set = [];
    foreach (['fullName', 'mobileNumber', 'roomNumber', 'hostelName'] as $f) {
        if (isset($d[$f]) && trim($d[$f]) !== '') $set[$f] = trim($d[$f]);
    }
    if (empty($set)) sendJson(['message' => 'Nothing to update'], 400);
    updateById($manager, $DB_NAME, 'users', $id, $set);
    $user = findOne($manager, $DB_NAME, 'users', ['_id' => oid($id)]);
    unset($user['password']);
    sendJson(['message' => 'Profile updated', 'user' => $user], 200);
}

sendJson(['message' => 'Method not allowed'], 405);
