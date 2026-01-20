<?php
session_start();
require_once 'config/db.php';

if (!isset($_SESSION['user_id'])) {
    header("Location: auth.php");
    exit;
}

// Obtener datos del usuario y cuenta
$user_id = $_SESSION['user_id'];
$stmt = $pdo->prepare("
    SELECT u.full_name, a.balance, a.credit_limit 
    FROM users u 
    JOIN accounts a ON u.id = a.user_id 
    WHERE u.id = ?
");
$stmt->execute([$user_id]);
$user_data = $stmt->fetch();

// Obtener transacciones recientes
$stmt = $pdo->prepare("
    SELECT t.*, u_sender.username as sender_name, u_receiver.username as receiver_name 
    FROM transactions t
    JOIN users u_sender ON t.sender_id = u_sender.id
    JOIN users u_receiver ON t.receiver_id = u_receiver.id
    WHERE t.sender_id = ? OR t.receiver_id = ?
    ORDER BY t.created_at DESC LIMIT 10
");
$stmt->execute([$user_id, $user_id]);
$transactions = $stmt->fetchAll();

include 'includes/header.php';
?>

<div class="row">
    <div class="col-md-4">
        <div class="card bg-primary text-white mb-4">
            <div class="card-body">
                <h5 class="card-title">Mi Balance ($AN)</h5>
                <h2 class="display-4"><?= number_format($user_data['balance'], 2) ?></h2>
                <p>Límite de Crédito: <?= number_format($user_data['credit_limit'], 2) ?></p>
            </div>
        </div>
        <div class="d-grid gap-2">
            <a href="transfer.php" class="btn btn-success btn-lg">Realizar Transferencia</a>
            <a href="marketplace.php" class="btn btn-outline-primary btn-lg">Ir al Mercado</a>
        </div>
    </div>
    
    <div class="col-md-8">
        <h3 class="mb-3">Movimientos Recientes</h3>
        <div class="table-responsive">
            <table class="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>Fecha</th>
                        <th>Origen/Destino</th>
                        <th>Descripción</th>
                        <th>Monto</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (count($transactions) > 0): ?>
                        <?php foreach($transactions as $t): ?>
                            <?php 
                                $is_sender = ($t['sender_id'] == $user_id);
                                $counterparty = $is_sender ? $t['receiver_name'] : $t['sender_name'];
                                $color = $is_sender ? 'text-danger' : 'text-success';
                                $sign = $is_sender ? '-' : '+';
                            ?>
                            <tr>
                                <td><?= date('d/m/Y H:i', strtotime($t['created_at'])) ?></td>
                                <td>
                                    <?= $is_sender ? 'A: ' : 'De: ' ?> <strong><?= htmlspecialchars($counterparty) ?></strong>
                                </td>
                                <td><?= htmlspecialchars($t['description']) ?></td>
                                <td class="<?= $color ?> fw-bold">
                                    <?= $sign . number_format($t['amount'], 2) ?>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <tr><td colspan="4" class="text-center">No hay movimientos aún.</td></tr>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
    </div>
</div>

<?php include 'includes/footer.php'; ?>
