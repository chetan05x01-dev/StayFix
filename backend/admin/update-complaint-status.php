<?php
require_once __DIR__ . '/../config/db.php';
if ($_SERVER['REQUEST_METHOD'] !== 'PUT' && $_SERVER['REQUEST_METHOD'] !== 'POST') sendJson(['error' => 'Method not allowed, use PUT'], 405);
$id = $_GET['id'] ?? '';
if (!$id) sendJson(['error' => 'Missing id'], 400);
$d = jsonInput();
$status = trim($d['status'] ?? '');
$remark = trim($d['adminRemark'] ?? ($d['admin_remark'] ?? ''));
if (!$status) sendJson(['error' => 'Status is required'], 400);
if (!in_array($status, ['Pending', 'In Progress', 'Resolved'])) sendJson(['error' => 'Invalid status'], 400);
$n = updateById($manager, $DB_NAME, 'complaints', $id, ['status' => $status, 'adminRemark' => $remark, 'viewedByAdmin' => true]);
if ($n === 0) {
    // check exists
    $c = findOne($manager, $DB_NAME, 'complaints', ['_id' => oid($id)]);
    if (!$c) sendJson(['error' => 'Complaint not found'], 404);
}
sendJson(['message' => 'Complaint updated successfully!'], 200);
