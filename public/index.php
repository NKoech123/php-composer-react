<?php
require_once __DIR__ . '/../vendor/autoload.php';

// Simple router - redirect API calls, otherwise serve React app
$requestUri = $_SERVER['REQUEST_URI'];
$requestPath = parse_url($requestUri, PHP_URL_PATH);

// If it's an API route, include the appropriate file
if (strpos($requestPath, '/api/') === 0) {
    $apiFile = __DIR__ . $requestPath . '.php';
    if (file_exists($apiFile)) {
        include $apiFile;
        exit;
    } else {
        http_response_code(404);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'API endpoint not found']);
        exit;
    }
}

// Serve static assets (CSS, JS, images, etc.)
if (preg_match('/\.(?:css|js|jpg|jpeg|png|gif|svg|ico|woff|woff2|ttf|eot)$/', $requestPath)) {
    return false; // Let PHP's built-in server handle static files
}

// Otherwise, serve the React app
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP + React Starter</title>
    <script type="module" crossorigin src="/assets/index.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index.css">
</head>
<body>
    <div id="root"></div>
</body>
</html>

