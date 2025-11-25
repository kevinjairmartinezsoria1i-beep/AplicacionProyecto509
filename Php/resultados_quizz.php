<?php
session_start();


if (!isset($_SESSION['email']) || $_SESSION['role'] != 'admin') {
    header("Location: login.php");
    exit();
}


$conn = new mysqli("localhost", "root", "", "cuestionariokev");
if ($conn->connect_error) {
    die("Error al conectar con cuestionariokev: " . $conn->connect_error);
}

$resultados = $conn->query("SELECT * FROM resultados ORDER BY id ASC");
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Resultados del Quizz</title>
<style>
body {
  background: #000;
  color: #0ef;
  font-family: Arial, sans-serif;
  padding: 20px;
}
nav {
  background: #111;
  padding: 10px;
  border: 1px solid #0ef;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
nav a {
  color: #0ef;
  text-decoration: none;
  margin-right: 20px;
  font-weight: bold;
}
nav a:hover {
  text-decoration: underline;
}
table {
  width: 100%;
  border-collapse: collapse;
  background: #111;
  color: #fff;
  margin-top: 20px;
}
th, td {
  padding: 10px;
  border: 1px solid #0ef;
  text-align: center;
}
</style>
</head>
<body>

<nav>
  <div>
    <a href="admin.php">👥 Usuarios</a>
    <a href="resultados_quizz.php">🧠 Resultados del Quizz</a>
  </div>
  <div>
    <a href="logout.php">Cerrar sesión</a>
  </div>
</nav>

<h1>🧠 Resultados del Quizz de Física</h1>

<table>
  <tr>
    <th>ID</th>
    <th>Usuario</th>
    <th>Fecha</th>
    <th>Puntaje</th>
  </tr>

  <?php while($row = $resultados->fetch_assoc()): ?>
  <tr>
    <td><?php echo $row['id']; ?></td>
    <td><?php echo htmlspecialchars($row['nombre']); ?></td>
    <td><?php echo $row['fecha']; ?></td>
    <td><?php echo $row['puntaje']; ?> / 20</td>
  </tr>
  <?php endwhile; ?>
</table>


</body>
</html>
