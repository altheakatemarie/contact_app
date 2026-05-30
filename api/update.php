<?php
include "db.php";

$id = $_POST['id'];
$name = $_POST['name'];
$phone = $_POST['phone'];
$email = $_POST['email'];
$address = $_POST['address'];

$sql = "UPDATE contacts SET 
        name='$name', 
        phone='$phone', 
        email='$email', 
        address='$address' 
        WHERE id=$id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Contact updated successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to update contact"]);
}
?>