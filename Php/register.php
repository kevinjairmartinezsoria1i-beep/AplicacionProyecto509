<?php
include 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $role = "user"; 

    $sql = "INSERT INTO users (username, email, password, role) VALUES ('$username', '$email', '$password', '$role')";

    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('✅ Usuario registrado con éxito. Ahora inicia sesión.'); window.location.href='login.php';</script>";
    } else {
        echo "<script>alert('❌ Error al registrar usuario.'); window.location.href='register.php';</script>";
    }
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Registro | Physics Dokea</title>
  <link rel="stylesheet" href="/Css/login2.css">
</head>
<body>
  <div class="wrapper">
    <div class="form-wrapper sign-up">
      <form action="register.php" method="POST">
        <h2>Registro</h2>
        <div class="input-group">
          <input type="text" name="username" required>
          <label>Username</label>
        </div>
        <div class="input-group">
          <input type="email" name="email" required>
          <label>Email</label>
        </div>
        <div class="input-group">
          <input type="password" name="password" required>
          <label>Password</label>
        </div>
        <button type="submit">Registrar</button>
        <div class="signUp-link">
          <p>¿Ya tienes cuenta? <a href="login.php">Inicia sesión</a></p>
        </div>
      </form>
    </div>
  </div>
</body>
</html>
