<?php
session_start();
require_once 'config/db.php';

// Función helper para limpiar input
function sanitize($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

// Manejo de acciones POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action']) && $_POST['action'] === 'register') {
        // Registro
        $username = sanitize($_POST['username']);
        $email = sanitize($_POST['email']);
        $password = $_POST['password'];
        $fullname = sanitize($_POST['fullname']);

        // Validación básica
        if (empty($username) || empty($email) || empty($password) || empty($fullname)) {
            $_SESSION['error'] = "Todos los campos son obligatorios.";
        } else {
            try {
                // Verificar si usuario existe
                $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
                $stmt->execute([$username, $email]);
                if ($stmt->rowCount() > 0) {
                    $_SESSION['error'] = "El usuario o email ya existe.";
                } else {
                    $pdo->beginTransaction();

                    // 1. Crear usuario
                    $hash = password_hash($password, PASSWORD_DEFAULT);
                    $stmt = $pdo->prepare("INSERT INTO users (username, email, password_hash, full_name) VALUES (?, ?, ?, ?)");
                    $stmt->execute([$username, $email, $hash, $fullname]);
                    $user_id = $pdo->lastInsertId();

                    // 2. Crear cuenta con límite de crédito por defecto (-100)
                    $stmt = $pdo->prepare("INSERT INTO accounts (user_id, balance, credit_limit) VALUES (?, 0.00, -100.00)");
                    $stmt->execute([$user_id]);

                    $pdo->commit();
                    $_SESSION['success'] = "Registro exitoso. Por favor inicia sesión.";
                }
            } catch (Exception $e) {
                $pdo->rollBack();
                $_SESSION['error'] = "Error en el registro: " . $e->getMessage();
            }
        }
        header("Location: auth.php");
        exit;

    } elseif (isset($_POST['action']) && $_POST['action'] === 'login') {
        // Login
        $username = sanitize($_POST['username']);
        $password = $_POST['password'];

        try {
            $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
            $stmt->execute([$username]);
            $user = $stmt->fetch();

            if ($user && password_verify($password, $user['password_hash'])) {
                // Sesión segura
                session_regenerate_id(true);
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['username'] = $user['username'];
                $_SESSION['role'] = $user['role'];
                
                // Token CSRF para formularios
                if (empty($_SESSION['csrf_token'])) {
                    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
                }

                header("Location: index.php");
                exit;
            } else {
                $_SESSION['error'] = "Credenciales incorrectas.";
            }
        } catch (Exception $e) {
            $_SESSION['error'] = "Error login: " . $e->getMessage();
        }
        header("Location: auth.php");
        exit;
    }
}

// Manejo de acción GET para Logout
if (isset($_GET['action']) && $_GET['action'] === 'logout') {
    session_destroy();
    header("Location: auth.php");
    exit;
}

// Vista
include 'includes/header.php';
?>

<div class="row justify-content-center">
    <!-- Formulario Login -->
    <div class="col-md-5">
        <div class="card p-4 mb-4">
            <h3 class="text-center mb-3">Iniciar Sesión</h3>
            <form method="POST" action="auth.php">
                <input type="hidden" name="action" value="login">
                <div class="mb-3">
                    <label>Usuario</label>
                    <input type="text" name="username" class="form-control" required>
                </div>
                <div class="mb-3">
                    <label>Contraseña</label>
                    <input type="password" name="password" class="form-control" required>
                </div>
                <button type="submit" class="btn btn-primary w-100">Entrar</button>
            </form>
        </div>
    </div>

    <!-- Formulario Registro -->
    <div class="col-md-5">
        <div class="card p-4">
            <h3 class="text-center mb-3">Registrarse</h3>
            <form method="POST" action="auth.php">
                <input type="hidden" name="action" value="register">
                <div class="mb-3">
                    <label>Nombre Completo</label>
                    <input type="text" name="fullname" class="form-control" required>
                </div>
                <div class="mb-3">
                    <label>Usuario</label>
                    <input type="text" name="username" class="form-control" required>
                </div>
                <div class="mb-3">
                    <label>Email</label>
                    <input type="email" name="email" class="form-control" required>
                </div>
                <div class="mb-3">
                    <label>Contraseña</label>
                    <input type="password" name="password" class="form-control" required>
                </div>
                <button type="submit" class="btn btn-success w-100">Crear Cuenta</button>
            </form>
        </div>
    </div>
</div>

<?php include 'includes/footer.php'; ?>
