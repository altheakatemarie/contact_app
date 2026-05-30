<?php
include "db.php";

$id = $_POST['id'];

$sql = "DELETE FROM contacts WHERE id=$id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Contact deleted successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to delete contact"]);
}
?>