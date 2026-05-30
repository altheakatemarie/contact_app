<?php
$conn = new mysqli("localhost", "root", "", "contact_app");

if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Database connection failed"]));
}
?>