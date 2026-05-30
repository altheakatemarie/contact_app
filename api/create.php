<?php
include "db.php";

$name = $_POST['name'];
$phone = $_POST['phone'];
$email = $_POST['email'];
$address = $_POST['address'];

$sql = "INSERT INTO contacts (name, phone, email, address) VALUES ('$name', '$phone', '$email', '$address')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Contact added successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to add contact"]);
}
?>