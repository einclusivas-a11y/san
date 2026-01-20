<?php
// config/db.php

// Configuración de la base de datos
// Por favor, cambia estas credenciales por las de tu entorno local/producción
define('DB_HOST', 'localhost');
define('DB_NAME', 'san_wallet');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // Lanza excepciones en caso de error
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // Devuelve arrays asociativos
    PDO::ATTR_EMULATE_PREPARES   => false,                  // Desactiva la emulación para mayor seguridad
];

try {
    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
    $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
} catch (\PDOException $e) {
    // En producción, no mostrar el mensaje de error exacto al usuario
    die("Error de conexión a la base de datos: " . $e->getMessage());
}
?>
