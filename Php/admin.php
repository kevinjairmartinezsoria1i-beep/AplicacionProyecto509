<?php
session_start();
include 'config.php';

if (!isset($_SESSION['email']) || $_SESSION['role'] != 'admin') {
    header("Location: login.php");
    exit();
}

if (isset($_GET['delete'])) {
    $id = $_GET['delete'];
    $conn->query("DELETE FROM users WHERE id=$id");
    header("Location: admin.php");
    exit();
}

if (isset($_POST['update'])) {
    $id = $_POST['id'];
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $role = $_POST['role'];

    $conn->query("UPDATE users SET username='$username', email='$email', password='$password', role='$role' WHERE id=$id");
    header("Location: admin.php");
    exit();
}

$users = $conn->query("SELECT * FROM users");
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Panel de Administración</title>
<style>
body {
  margin: 0;
  background: radial-gradient(circle at top left, #000010, #000);
  color: #0ff;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  min-height: 100vh;
  padding: 0;
  overflow-x: hidden;
}

/* ===== NAVBAR ===== */
nav {
  background: linear-gradient(90deg, #0ef, #08f, #0ef);
  border-bottom: 3px solid #00ffff44;
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 0 20px #0ef5;
}
nav div a {
  color: #000;
  text-decoration: none;
  margin: 0 15px;
  font-weight: bold;
  font-size: 1.1em;
  transition: 0.3s;
}
nav div a:hover {
  color: #fff;
  text-shadow: 0 0 10px #fff;
}

/* ===== HEADER ===== */
h1 {
  text-align: center;
  margin-top: 40px;
  font-size: 2em;
  letter-spacing: 1px;
  color: #0ef;
  text-shadow: 0 0 10px #0ef, 0 0 30px #0ff;
}

/* ===== TABLE ===== */
table {
  width: 90%;
  margin: 40px auto;
  border-collapse: collapse;
  background: rgba(10, 10, 20, 0.9);
  border: 1px solid #0ef5;
  box-shadow: 0 0 25px #0ef4;
  border-radius: 10px;
  overflow: hidden;
}
th {
  background: linear-gradient(90deg, #0ef, #00c3ff);
  color: #000;
  font-size: 1.1em;
  padding: 12px;
  text-shadow: 0 0 4px #fff8;
}
td {
  padding: 10px;
  border-bottom: 1px solid #0ef3;
  text-align: center;
}
tr:hover {
  background: rgba(0, 255, 255, 0.1);
  transition: 0.3s;
}

/* ===== INPUTS ===== */
input, select {
  background: #0a0a14;
  color: #0ef;
  border: 1px solid #0ef;
  border-radius: 5px;
  padding: 6px;
  width: 90%;
  text-align: center;
  transition: 0.3s;
}
input:focus, select:focus {
  outline: none;
  box-shadow: 0 0 10px #0ef;
}

/* ===== BUTTONS ===== */
button {
  background: linear-gradient(90deg, #0ef, #00c3ff);
  border: none;
  color: #000;
  padding: 6px 12px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}
button:hover {
  box-shadow: 0 0 15px #0ef;
  transform: scale(1.05);
}
a {
  color: #f33;
  font-weight: bold;
  text-decoration: none;
}
a:hover {
  color: #fff;
  text-shadow: 0 0 10px #f33;
}

/* ===== SCROLLBAR ===== */
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  background: #000;
}
::-webkit-scrollbar-thumb {
  background: #0ef;
  border-radius: 5px;
}
::-webkit-scrollbar-thumb:hover {
  background: #00c3ff;
}
</style>
</head>
<body>

<nav>
  <div>
    <a href="admin.php">👥 Usuarios</a>
    <a href="resultados_quizz.php">🧠 Resultados</a>
  </div>
  <div>
    <a href="logout.php">🚪 Cerrar sesión</a>
  </div>
</nav>

<h1>⚙️ Panel de Administración — Gestión de Usuarios</h1>

<table>
<tr>
  <th>ID</th>
  <th>Usuario</th>
  <th>Email</th>
  <th>Password</th>
  <th>Rol</th>
  <th>Acciones</th>
</tr>

<?php while ($row = $users->fetch_assoc()): ?>
<tr>
  <form action="admin.php" method="POST">
    <td><?php echo $row['id']; ?></td>
    <td><input type="text" name="username" value="<?php echo $row['username']; ?>"></td>
    <td><input type="email" name="email" value="<?php echo $row['email']; ?>"></td>
    <td><input type="text" name="password" value="<?php echo $row['password']; ?>"></td>
    <td>
      <select name="role">
        <option value="user" <?php if($row['role']=='user') echo 'selected'; ?>>Usuario</option>
        <option value="admin" <?php if($row['role']=='admin') echo 'selected'; ?>>Administrador</option>
      </select>
    </td>
    <td>
      <input type="hidden" name="id" value="<?php echo $row['id']; ?>">
      <button type="submit" name="update">💾 Guardar</button>
      <a href="admin.php?delete=<?php echo $row['id']; ?>" onclick="return confirm('¿Eliminar usuario?')">🗑️ Eliminar</a>
    </td>
  </form>
</tr>
<?php endwhile; ?>
</table>

</body>
</html>
