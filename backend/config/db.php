<?php
// MongoDB connection using native php-mongodb extension (no composer needed)
// Requires: XAMPP php_mongodb.dll enabled + MongoDB running on 127.0.0.1:27017
require_once __DIR__ . '/cors.php';

$MONGO_URI = 'mongodb://127.0.0.1:27017';
$DB_NAME = 'stayfix';

try {
    $manager = new MongoDB\Driver\Manager($MONGO_URI);
} catch (Exception $e) {
    sendJson(['message' => 'MongoDB connection failed: ' . $e->getMessage()], 500);
}

// Helpers
function oid($id) {
    try { return new MongoDB\BSON\ObjectId($id); }
    catch (Exception $e) { return null; }
}

function docToArray($doc) {
    $arr = (array)$doc;
    foreach ($arr as $k => $v) {
        if ($v instanceof MongoDB\BSON\ObjectId) $arr[$k] = (string)$v;
        if ($v instanceof MongoDB\BSON\UTCDateTime) $arr[$k] = $v->toDateTime()->format('c');
    }
    if (isset($arr['_id']) && $arr['_id'] instanceof MongoDB\BSON\ObjectId) {
        $arr['_id'] = (string)$arr['_id'];
    }
    // expose id alias for React (old Node API used id)
    if (isset($arr['_id'])) $arr['id'] = $arr['_id'];
    return $arr;
}

function findMany($manager, $db, $collection, $filter = [], $options = []) {
    $query = new MongoDB\Driver\Query($filter, $options);
    $cursor = $manager->executeQuery("$db.$collection", $query);
    $out = [];
    foreach ($cursor as $doc) $out[] = docToArray($doc);
    return $out;
}

function findOne($manager, $db, $collection, $filter) {
    $res = findMany($manager, $db, $collection, $filter, ['limit' => 1]);
    return $res[0] ?? null;
}

function insertOne($manager, $db, $collection, $doc) {
    $bulk = new MongoDB\Driver\BulkWrite;
    $doc['createdAt'] = new MongoDB\BSON\UTCDateTime();
    $doc['updatedAt'] = new MongoDB\BSON\UTCDateTime();
    $id = $bulk->insert($doc);
    $manager->executeBulkWrite("$db.$collection", $bulk);
    return (string)$id;
}

function updateById($manager, $db, $collection, $id, $set) {
    $o = oid($id);
    if (!$o) return 0;
    $bulk = new MongoDB\Driver\BulkWrite;
    $set['updatedAt'] = new MongoDB\BSON\UTCDateTime();
    $bulk->update(['_id' => $o], ['$set' => $set]);
    $res = $manager->executeBulkWrite("$db.$collection", $bulk);
    return $res->getModifiedCount();
}

function deleteById($manager, $db, $collection, $id) {
    $o = oid($id);
    if (!$o) return 0;
    $bulk = new MongoDB\Driver\BulkWrite;
    $bulk->delete(['_id' => $o]);
    $res = $manager->executeBulkWrite("$db.$collection", $bulk);
    return $res->getDeletedCount();
}

function countDocs($manager, $db, $collection, $filter = []) {
    $cmd = new MongoDB\Driver\Command(['count' => $collection, 'query' => (object)$filter]);
    $cursor = $manager->executeCommand($db, $cmd);
    $res = $cursor->toArray()[0] ?? null;
    return $res ? (int)$res->n : 0;
}
