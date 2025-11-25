<?php
session_start();

if (!isset($_SESSION['email'])) {
    header("Location: login.php");
    exit();
}

if ($_SESSION['role'] !== 'user') {
    header("Location: admin.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Bienvenido Usuario</title>
  <style>
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: #000;
      color: #0ef;
      font-family: Arial, sans-serif;
    }
    .box {
      background: #111;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 0 20px #0ef;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="box">
    <h1>✅ Bienvenido <?php echo $_SESSION['username']; ?>!</h1>
    <p>Has iniciado sesión correctamente como <b>usuario</b>.</p>
    <a href="index.php"></a>
  </div>
</body>
</html>
