<?php
require_once __DIR__ . '/../config/db.php';
$id = $_GET['id'] ?? '';
if (!$id) sendJson(['error' => 'Missing id'], 400);
$o = oid($id);
if ($o) {
    // cascade delete complaints
    $bulk = new MongoDB\Driver\BulkWrite;
    $bulk->delete(['studentId' => $o]);
    $manager->executeBulkWrite("$DB_NAME.complaints", $bulk);
}
deleteById($manager, $DB_NAME, 'users', $id);
sendJson(['message' => 'Student deleted'], 200);
