<?php

//i have to send call from server to google places api bcz its not loaded giving me the security error from google
//this file only uses to call api
header('Access-Control-Allow-Origin: *');

$placeId = $_GET['place_id'] ?? '';
$apiKey = $_GET['key'] ?? '';
$fields = $_GET['fields'] ?? 'reviews,name,formatted_address';

if (empty($placeId) || empty($apiKey)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing place_id or key parameter']);
    exit;
}

$url = "https://maps.googleapis.com/maps/api/place/details/json?place_id=" . urlencode($placeId) . "&fields=" . urlencode($fields) . "&key=" . urlencode($apiKey);

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode !== 200) {
    http_response_code($httpCode);
    echo json_encode(['error' => 'HTTP error: ' . $httpCode]);
    exit;
}

echo $response;
?>