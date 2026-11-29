<?php
require_once __DIR__ . '/../config/db.php';
if ($_SERVER['REQUEST_METHOD'] !== 'DELETE' && $_SERVER['REQUEST_METHOD'] !== 'GET') sendJson(['error' => 'Method not allowed'], 405);
$id = $_GET['id'] ?? '';
if (!$id) sendJson(['error' => 'Missing id'], 400);
deleteById($manager, $DB_NAME, 'complaints', $id);
sendJson(['message' => 'Complaint deleted'], 200);
