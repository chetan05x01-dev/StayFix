<?php
// Shared helper: unviewed / overdue flags for complaints (computed on the fly, no cron needed)
// NOTE: isko hamesha config/db.php ke BAAD include karo (ye db helpers use karta hai).

// Thresholds: complaint kitni der tak padi rahe to "Overdue" maani jaye
const OVERDUE_PENDING_HOURS = 24;    // Pending > 24h
const OVERDUE_PROGRESS_HOURS = 48;   // In Progress > 48h

// $c (array, reference se mutate) me flags add karta hai:
//   viewedByAdmin (bool, default false), waitHours, isNew, isOverdue, isPending, needsAction
function computeComplaintFlags(&$c) {
    $viewed = !empty($c['viewedByAdmin']);
    $c['viewedByAdmin'] = $viewed;

    $created = isset($c['createdAt']) ? strtotime($c['createdAt']) : false;
    $waitHours = 0;
    if ($created !== false && $created > 0) {
        $waitHours = max(0, (int)floor((time() - $created) / 3600));
    }
    $c['waitHours'] = $waitHours;

    $status = trim($c['status'] ?? 'Pending');
    $c['status'] = $status; // normalize uppercase "PENDING" -> "Pending"
    $open = in_array($status, ['Pending', 'In Progress'], true);

    $threshold = $status === 'Pending'
        ? OVERDUE_PENDING_HOURS
        : ($status === 'In Progress' ? OVERDUE_PROGRESS_HOURS : PHP_INT_MAX);

    // New = fresh (threshold se pehle) + admin ne nahi khola + open status (Resolved/Closed nahi)
    $c['isNew'] = $created !== false && !$viewed && $open && $waitHours < $threshold;

    $c['isOverdue'] = $open && $waitHours >= $threshold;

    // Pending = abhi bhi Pending status hai (New wali bhi isme count hoti hain)
    $c['isPending'] = $status === 'Pending';

    $c['needsAction'] = $c['isNew'] || $c['isOverdue'] || $c['isPending'];
}