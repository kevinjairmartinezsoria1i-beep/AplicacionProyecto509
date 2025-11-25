<?php
header('Content-Type: application/json');

$servername = "localhost";
$username = "root";   
$password = "";      
$dbname = "cuestionariokev";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["status" => "error", "mensaje" => "Error de conexión: " . $conn->connect_error]));
}

$data = json_decode(file_get_contents("php://input"), true);

$nombre = $conn->real_escape_string($data['nombre']);
$puntaje = intval($data['puntaje']);
$tiempo = $conn->real_escape_string($data['tiempo']);

$sql = "INSERT INTO resultados (nombre, puntaje, tiempo) VALUES ('$nombre', $puntaje, '$tiempo')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "ok", "mensaje" => "Resultado guardado correctamente"]);
} else {
    echo json_encode(["status" => "error", "mensaje" => "Error al guardar: " . $conn->error]);
}

$conn->close();
?>
