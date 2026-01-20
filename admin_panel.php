<?php
session_start();
require_once 'config/db.php';

// Verificar rol de admin
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    die("Acceso denegado. Se requiere rol de administrador.");
}

// Lógica para actualizar límite de crédito
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_limit'])) {
    $target_user_id = $_POST['user_id'];
    $new_limit = $_POST['new_limit']; // Debería ser negativo o cero
    
    // Validación: Límite no puede ser mayor que el balance actual para evitar inconsistencia inmediata
    // OJO: La restricción CHECK en DB (balance >= limit) fallará si el nuevo límite es mayor que el balance actual (ej. balance -50, nuevo limite -40). 
    // -50 >= -40 es FALSO.
    // PHP debería capturar ese error SQL.
    
    try {
        $stmt = $pdo->prepare("UPDATE accounts SET credit_limit = ? WHERE user_id = ?");
        $stmt->execute([$new_limit, $target_user_id]);
        $message = "Límite actualizado correctamente.";
    } catch (PDOException $e) {
        $error = "Error al actualizar: " . $e->getMessage();
    }
}

// Auditoría del Sistema (Suma Cero)
$stmtSum = $pdo->query("SELECT SUM(balance) as total_system_balance FROM accounts");
$system_audit = $stmtSum->fetch()['total_system_balance'];
$is_balanced = (abs($system_audit) < 0.01); // Flotantes

// Listar Usuarios
$stmtUsers = $pdo->query("SELECT u.id, u.username, u.full_name, a.balance, a.credit_limit FROM users u JOIN accounts a ON u.id = a.user_id");
$users = $stmtUsers->fetchAll();

include 'includes/header.php';
?>

<div class="container">
    <h1 class="mb-4">Panel de Administración</h1>

    <!-- Auditoría -->
    <div class="card mb-4 <?= $is_balanced ? 'border-success' : 'border-danger' ?>">
        <div class="card-body">
            <h5 class="card-title">Auditoría del Sistema (Suma Cero)</h5>
            <p class="display-6">Balance Total: <span class="<?= $is_balanced ? 'text-success' : 'text-danger' ?>"><?= number_format($system_audit, 2) ?></span></p>
            <?php if (!$is_balanced): ?>
                <div class="alert alert-danger">¡ALERTA! El sistema no está balanceado. La suma de todas las cuentas debe ser cero.</div>
            <?php else: ?>
                <div class="alert alert-success">El sistema funciona correctamente (Suma Cero).</div>
            <?php endif; ?>
        </div>
    </div>

    <!-- Gestión de Usuarios -->
    <div class="card">
        <div class="card-header">Gestión de Crédito</div>
        <div class="card-body">
            <?php if (isset($error)) echo "<div class='alert alert-danger'>$error</div>"; ?>
            <?php if (isset($message)) echo "<div class='alert alert-success'>$message</div>"; ?>

            <div class="table-responsive">
                <table class="table table-sm">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Usuario</th>
                            <th>Balance Actual</th>
                            <th>Límite de Crédito</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach($users as $u): ?>
                            <tr>
                                <td><?= $u['id'] ?></td>
                                <td>
                                    <strong><?= htmlspecialchars($u['username']) ?></strong><br>
                                    <small><?= htmlspecialchars($u['full_name']) ?></small>
                                </td>
                                <td class="<?= $u['balance'] < 0 ? 'text-danger' : 'text-success' ?>">
                                    <?= number_format($u['balance'], 2) ?>
                                </td>
                                <td>
                                    <form method="POST" action="admin_panel.php" class="d-flex">
                                        <input type="hidden" name="user_id" value="<?= $u['id'] ?>">
                                        <input type="hidden" name="update_limit" value="1">
                                        <input type="number" step="10" name="new_limit" class="form-control form-control-sm me-2" style="width: 100px;" value="<?= number_format($u['credit_limit'], 0, '', '') ?>">
                                        <button type="submit" class="btn btn-sm btn-primary">Actualizar</button>
                                    </form>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>

<?php include 'includes/footer.php'; ?>
