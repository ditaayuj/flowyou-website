<?php
session_start();
include "koneksi.php";

$email = $_POST['email'];
$password = $_POST['password'];

$query = "SELECT * FROM users WHERE email='$email' AND password='$password'";
$result = mysqli_query($conn, $query);

if (mysqli_num_rows($result) > 0) {
    $_SESSION['user'] = $email;
    header("Location: index.html");
    exit;
} else {
    echo "<script>
        alert('Email atau password salah!');
        window.location.href='page.html';
    </script>";
}
?>