<?php
// sendToTelegram.php - sends booking details to Telegram
$token = "7385242057:AAE2dtOIdyXX76YCVXRWgdwj-gOEeb0e6fY";
$chat_id = "5719452409";

$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$phone = isset($_POST['phone']) ? trim($_POST['phone']) : '';
$service = isset($_POST['service']) ? trim($_POST['service']) : '';
$date = isset($_POST['date']) ? trim($_POST['date']) : '';
$time = isset($_POST['time']) ? trim($_POST['time']) : '';

if (!$name || !$phone) {
  echo 'error';
  exit;
}

$message = "💄 New Booking Received%0A";
$message .= "👤 Name: " . rawurlencode($name) . "%0A";
$message .= "📞 Phone: " . rawurlencode($phone) . "%0A";
$message .= "🛍️ Service: " . rawurlencode($service) . "%0A";
$message .= "📅 Date: " . rawurlencode($date) . "%0A";
$message .= "⏰ Time: " . rawurlencode($time);

$url = "https://api.telegram.org/bot{$token}/sendMessage?chat_id={$chat_id}&text={$message}";

$options = array(
  'http' => array(
    'method'  => 'GET',
    'header'  => "Content-Type:application/x-www-form-urlencoded\r\n"
  )
);
$context  = stream_context_create($options);
$result = @file_get_contents($url, false, $context);

if ($result !== false) {
  echo 'success';
} else {
  echo 'error';
}
?>