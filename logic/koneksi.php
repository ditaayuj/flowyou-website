<?php
$conn = mysqli_connect("localhost", "root", "", "flowyou");

if (!$conn) {
    die("Koneksi gagal: " . mysqli_connect_error());
}
?>