<?php

session_start();
if (isset($_SESSION['email'])) {
    header("Location: index.php"); 
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login y Registro</title>
  <link rel="stylesheet" href="/Css/login2.css">
</head>
<body>
  <div class="wrapper">
    
    
    <div class="form-wrapper sign-in">
      <form action="login.php" method="POST">
        <h2>Login</h2>
        <div class="input-group">
          <input type="email" name="email" required>
          <label>Email</label>
        </div>
        <div class="input-group">
          <input type="password" name="password" required>
          <label>Password</label>
        </div>
        <div class="remember">
          <label><input type="checkbox"> Remember me</label>
        </div>
        <button type="submit">Login</button>
        <div class="signUp-link">
          <p>No tienes cuenta? <a href="#" class="signUpBtn-link">Sign Up</a></p>
        </div>
      </form>
    </div>

    
    <div class="form-wrapper sign-up">
      <form action="register.php" method="POST">
        <h2>Sign Up</h2>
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
        <div class="remember">
          <label><input type="checkbox" required> Acepto términos & condiciones</label>
        </div>
        <button type="submit">Sign Up</button>
        <div class="signUp-link">
          <p>¿Ya tienes cuenta? <a href="#" class="signInBtn-link">Sign In</a></p>
        </div>
      </form>
    </div>
  </div>

  <script src="/Js/login2.js"></script>
</body>
</html>
