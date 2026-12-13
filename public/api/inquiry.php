<?php
require __DIR__ . '/vendor/autoload.php';

// The PHP endpoint sits two directories below the private app root:
// repository root locally, or the directory above public_html on cPanel.
$dotenv = Dotenv\Dotenv::createUnsafeImmutable(dirname(__DIR__, 2));
$dotenv->safeLoad();

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method Not Allowed');
}

// Honeypot check (rejects bots that fill the hidden field)
if (!empty($_POST['bot-field'])) {
    header('Location: /inquiry/received/', true, 303);
    exit;
}

function text_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

$name = trim(str_replace(["\r", "\n"], ' ', (string) ($_POST['name'] ?? '')));
$email = trim((string) ($_POST['email'] ?? ''));
$company = trim((string) ($_POST['company'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if (
    $name === '' ||
    text_length($name) > 120 ||
    strlen($email) > 254 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    text_length($company) > 180 ||
    $message === '' ||
    text_length($message) > 3000
) {
    http_response_code(400);
    exit('Please provide a valid name, email, and message.');
}

// SMTP credentials must be supplied by the PHP runtime environment.
$smtpHost = trim((string) getenv('SMTP_HOST'));
$smtpPortValue = trim((string) getenv('SMTP_PORT'));
$smtpUser = trim((string) getenv('SMTP_USER'));
$smtpPass = (string) getenv('SMTP_PASSWORD');
$smtpFrom = trim((string) (getenv('SMTP_FROM') ?: $smtpUser));
$recipientEmail = trim((string) getenv('SMTP_TO'));

if (
    $smtpHost === '' ||
    $smtpPortValue === '' ||
    !ctype_digit($smtpPortValue) ||
    !in_array((int) $smtpPortValue, [465, 587], true) ||
    $smtpUser === '' ||
    $smtpPass === '' ||
    !filter_var($smtpFrom, FILTER_VALIDATE_EMAIL) ||
    !filter_var($recipientEmail, FILTER_VALIDATE_EMAIL)
) {
    error_log('Inquiry mail is unavailable because the SMTP environment is incomplete or invalid.');
    http_response_code(500);
    exit('Unable to send inquiry right now. Please try again later.');
}

$smtpPort = (int) $smtpPortValue;

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUser;
    $mail->Password = $smtpPass;
    $mail->SMTPSecure = $smtpPort === 465
        ? PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = $smtpPort;
    $mail->CharSet = 'UTF-8';
    $mail->isHTML(false);

    $mail->setFrom($smtpFrom, 'DigiPro Outsourcing Website');
    $mail->addAddress($recipientEmail);
    $mail->addReplyTo($email, $name);

    $mail->Subject = 'New Website Inquiry from ' . $name;
    $mail->Body = implode("\n", [
        "Name: {$name}",
        "Email: {$email}",
        'Company: ' . ($company !== '' ? $company : 'N/A'),
        '',
        'Message:',
        $message,
    ]);

    $mail->send();

    header('Location: /inquiry/received/', true, 303);
    exit;
} catch (Exception $e) {
    http_response_code(500);
    exit('Unable to send inquiry right now. Please try again later.');
}
