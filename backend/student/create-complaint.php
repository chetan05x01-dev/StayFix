<?php
require_once __DIR__ . '/../config/db.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendJson(['error' => 'Method not allowed'], 405);
$d = jsonInput();
$studentId = trim($d['studentId'] ?? '');
$title = trim($d['title'] ?? '');
$description = trim($d['description'] ?? '');
$category = trim($d['category'] ?? 'Others');
$roomNumber = trim($d['roomNumber'] ?? '');
$hostelName = trim($d['hostelName'] ?? '');

if (!$studentId || !$title || !$description) sendJson(['error' => 'Title, description and studentId required.'], 400);
$studentOid = oid($studentId);
if (!$studentOid) sendJson(['error' => 'Invalid studentId'], 400);

$complaintId = 'CMP-' . rand(1000, 9999);
$id = insertOne($manager, $DB_NAME, 'complaints', [
    'complaintId' => $complaintId,
    'studentId' => $studentOid,
    'title' => $title,
    'description' => $description,
    'category' => $category,
    'roomNumber' => $roomNumber,
    'hostelName' => $hostelName,
    'status' => 'Pending',
    'adminRemark' => '',
    'viewedByAdmin' => false,
]);
sendJson(['message' => 'Complaint submitted successfully!', 'id' => $id, 'complaintId' => $complaintId], 201);
