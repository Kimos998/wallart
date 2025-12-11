<?php
session_start();
require 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['password'])) {
        if (password_verify($_POST['password'], ADMIN_PASSWORD_HASH)) {
            $_SESSION['loggedin'] = true;
            header('Location: admin.php');
            exit;
        } else {
            header('Location: login.html?error=1');
            exit;
        }
    }
}
header('Location: login.html');
exit;
?>