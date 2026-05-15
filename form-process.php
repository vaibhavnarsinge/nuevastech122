<?php
/**
 * Form API - standalone, host on any PHP server.
 * CORS enabled - call from any frontend (static site, different domain).
 * Configure $EmailTo below.
 */
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit(0); }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo "Method Not Allowed"; exit; }

$EmailTo = "gajanan.butte@nuevastech.com, info@nuevastech.com, vaibhavnarsinge321@gmail.com";

function send($to, $subject, $body, $replyTo) {
	$headers = "From: info@nuevastech.com\r\n";
	$headers .= "Reply-To: " . $replyTo . "\r\n";
	$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
	return @mail($to, $subject, $body, $headers);
}

// Detect form type: contact (fname) vs appointment (name+date)
if (!empty($_POST["fname"])) {
	// === CONTACT FORM ===
	$errorMSG = "";
	if (empty($_POST["fname"])) $errorMSG = "Full Name is required. "; else $fname = $_POST["fname"];
	if (empty($_POST["email"])) $errorMSG .= "Email is required. "; else $email = $_POST["email"];
	if (empty($_POST["phone"])) $errorMSG .= "Phone is required. "; else $phone = $_POST["phone"];
	$service = !empty($_POST["time"]) ? $_POST["time"] : "Not selected";
	$message = !empty($_POST["message"]) ? $_POST["message"] : "—";

	$subject = 'Contact Inquiry from NuevasTech Website';
	$body = "Full Name: $fname\n\nEmail: $email\n\nPhone: $phone\n\nService: $service\n\nMessage: $message\n";
	$success = $errorMSG == "" && send($EmailTo, $subject, $body, $email);
} elseif (!empty($_POST["name"]) || !empty($_POST["date"])) {
	// === APPOINTMENT FORM ===
	$errorMSG = "";
	$name = $_POST["name"] ?? "";
	$email = $_POST["email"] ?? "";
	$date = $_POST["date"] ?? "";
	$time = $_POST["time"] ?? "";
	if (empty($name)) $errorMSG = "Name is required. ";
	if (empty($email)) $errorMSG .= "Email is required. ";
	if (empty($date)) $errorMSG .= "Date is required. ";
	if (empty($time)) $errorMSG .= "Time is required. ";
	$location = $_POST["location"] ?? "—";
	$record = $_POST["recordno"] ?? "—";

	$subject = 'Book Appointment from NuevasTech Website';
	$body = "Name: $name\nEmail: $email\nLocation: $location\nRecord No.: $record\nDate: $date\nTime: $time\n";
	$success = $errorMSG == "" && send($EmailTo, $subject, $body, $email);
} else {
	$success = false;
	$errorMSG = "Invalid request.";
}

echo ($success ? "success" : ($errorMSG ?: "Something went wrong :("));
