<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Sample API endpoint
$response = [
    'message' => 'Hello from PHP backend!',
    'timestamp' => date('Y-m-d H:i:s'),
    'status' => 'success'
];

echo json_encode($response);

