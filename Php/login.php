<?php
session_start();
include 'config.php';


if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['login'])) {
    $email = $_POST['email'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM users WHERE email='$email' AND password='$password'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $row = $result->fetch_assoc();
        $_SESSION['email'] = $row['email'];
        $_SESSION['username'] = $row['username'];
        $_SESSION['role'] = $row['role'];

        
        if ($row['role'] == 'admin') {
            header("Location: admin.php");
        } else {
            header("Location: index.php");
        }
        exit();
    } else {
        echo "<script>alert('❌ Credenciales incorrectas'); window.location.href='login.php';</script>";
    }
}


if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['register'])) {
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $role = $_POST['role']; 

    $sql = "INSERT INTO users (username, email, password, role)
            VALUES ('$username', '$email', '$password', '$role')";

    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('✅ Cuenta creada correctamente. Ahora inicia sesión.'); window.location.href='login.php';</script>";
    } else {
        echo "<script>alert('❌ Error al registrar usuario o correo duplicado.'); window.location.href='login.php';</script>";
    }
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Login y Registro | Dokea</title>
  <link rel="stylesheet" href="/Css/login2.css">
</head>
<body>
  <div class="wrapper">
    
 
    <div class="form-wrapper sign-in">
      <form action="login.php" method="POST">
        <h2>Iniciar Sesión</h2>
        <div class="input-group">
          <input type="email" name="email" required>
          <label>Email</label>
        </div>
        <div class="input-group">
          <input type="password" name="password" required>
          <label>Password</label>
        </div>
        <button type="submit" name="login">Entrar</button>
        <div class="signUp-link">
          <p>¿No tienes cuenta? <a href="#" class="signUpBtn-link">Regístrate</a></p>
        </div>
      </form>
    </div>


    <div class="form-wrapper sign-up">
      <form action="login.php" method="POST">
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
        <div class="input-group">
          <label>Tipo de cuenta</label><br>
          <select name="role" required>
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </div>
        <button type="submit" name="register">Registrar</button>
        <div class="signUp-link">
          <p>¿Ya tienes cuenta? <a href="#" class="signInBtn-link">Iniciar Sesión</a></p>
        </div>
      </form>
    </div>

  </div>
  <script src="/Js/login2.js"></script>
  <script>
const wrapper = document.querySelector(".wrapper");
const signUpLink = document.querySelector(".signUpBtn-link");
const signInLink = document.querySelector(".signInBtn-link");

signUpLink.addEventListener("click", () => {
  wrapper.classList.add("active");
});
signInLink.addEventListener("click", () => {
  wrapper.classList.remove("active");
});


for (let i = 0; i < 30; i++) {
  const particle = document.createElement("div");
  particle.classList.add("particle");
  document.body.appendChild(particle);
  const size = Math.random() * 6 + 2;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.top = `${Math.random() * 100}%`;
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.animationDuration = `${6 + Math.random() * 10}s`;
  particle.style.animationDelay = `${Math.random() * 5}s`;
}
</script>

</body>
</html>
