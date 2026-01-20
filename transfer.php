<?php
session_start();
require_once 'config/db.php';

if (!isset($_SESSION['user_id'])) {
    header("Location: auth.php");
    exit;
}

// Función simple para CSRF
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

$user_id = $_SESSION['user_id'];
$message = '';
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Validar CSRF
    if (!isset($_POST['csrf_token']) || $_POST['csrf_token'] !== $_SESSION['csrf_token']) {
        die("Error de validación CSRF.");
    }

    $recipient_username = trim($_POST['recipient']);
    $amount = filter_var($_POST['amount'], FILTER_VALIDATE_FLOAT);
    $description = trim($_POST['description']);

    if (empty($recipient_username) || !$amount || $amount <= 0 || empty($description)) {
        $error = "Datos inválidos. Verifica el destinatario y que el monto sea positivo.";
    } else {
        try {
            $pdo->beginTransaction();

            // 1. Obtener datos del remitente y bloquear fila (FOR UPDATE)
            $stmtSender = $pdo->prepare("SELECT id, user_id, balance, credit_limit FROM accounts WHERE user_id = ? FOR UPDATE");
            $stmtSender->execute([$user_id]);
            $senderAccount = $stmtSender->fetch();

            // 2. Obtener datos del destinatario
            // Primero buscamos el ID del usuario por nombre
            $stmtUser = $pdo->prepare("SELECT id FROM users WHERE username = ?");
            $stmtUser->execute([$recipient_username]);
            $recipientUser = $stmtUser->fetch();

            if (!$recipientUser) {
                throw new Exception("El usuario destinatario no existe.");
            }
            if ($recipientUser['id'] == $user_id) {
                throw new Exception("No puedes transferirte a ti mismo.");
            }

            // Bloquear cuenta destinatario
            $stmtReceiver = $pdo->prepare("SELECT id, user_id, balance FROM accounts WHERE user_id = ? FOR UPDATE");
            $stmtReceiver->execute([$recipientUser['id']]);
            $receiverAccount = $stmtReceiver->fetch();

            // 3. Validar fondos (Balance - Monto >= Límite)
            // Límite es negativo, ej: -100. Balance 0. 0 - 50 = -50 >= -100 (OK).
            // Balance -100. -100 - 10 = -110 < -100 (Error).
            if (($senderAccount['balance'] - $amount) < $senderAccount['credit_limit']) {
                throw new Exception("Fondos insuficientes. Excedes tu límite de crédito.");
            }

            // 4. Actualizar balances
            $newSenderBalance = $senderAccount['balance'] - $amount;
            $newReceiverBalance = $receiverAccount['balance'] + $amount;

            $updateSender = $pdo->prepare("UPDATE accounts SET balance = ? WHERE id = ?");
            $updateSender->execute([$newSenderBalance, $senderAccount['id']]);

            $updateReceiver = $pdo->prepare("UPDATE accounts SET balance = ? WHERE id = ?");
            $updateReceiver->execute([$newReceiverBalance, $receiverAccount['id']]);

            // 5. Registrar transacción
            $stmtTrans = $pdo->prepare("INSERT INTO transactions (sender_id, receiver_id, amount, description) VALUES (?, ?, ?, ?)");
            $stmtTrans->execute([$user_id, $recipientUser['id'], $amount, $description]);

            $pdo->commit();
            $message = "Transferencia de $AN " . number_format($amount, 2) . " realizada con éxito a $recipient_username.";
        } catch (Exception $e) {
            $pdo->rollBack();
            $error = "Error en la transacción: " . $e->getMessage();
        }
    }
}

include 'includes/header.php';
?>

<div class="row justify-content-center">
    <div class="col-md-6">
        <div class="card shadow">
            <div class="card-header bg-success text-white">
                <h4 class="mb-0">Nueva Transferencia</h4>
            </div>
            <div class="card-body">
                <?php if ($error): ?>
                    <div class="alert alert-danger"><?= htmlspecialchars($error) ?></div>
                <?php endif; ?>
                <?php if ($message): ?>
                    <div class="alert alert-success"><?= htmlspecialchars($message) ?></div>
                <?php endif; ?>

                <form method="POST" action="transfer.php">
                    <input type="hidden" name="csrf_token" value="<?= $_SESSION['csrf_token'] ?>">
                    
                    <div class="mb-3">
                        <label for="recipient" class="form-label">Destinatario (Usuario)</label>
                        <input type="text" class="form-control" id="recipient" name="recipient" 
                               value="<?= isset($_GET['to']) ? htmlspecialchars($_GET['to']) : '' ?>" required>
                    </div>

                    <div class="mb-3">
                        <label for="amount" class="form-label">Monto ($AN)</label>
                        <input type="number" step="0.01" min="0.01" class="form-control" id="amount" name="amount" required>
                    </div>

                    <div class="mb-3">
                        <label for="description" class="form-label">Concepto / Servicio</label>
                        <textarea class="form-control" id="description" name="description" rows="2" required 
                                  placeholder="Ej: Clase de Inglés, Reparación PC..."></textarea>
                    </div>

                    <button type="submit" class="btn btn-primary w-100">Enviar Fondos</button>
                    <a href="index.php" class="btn btn-link w-100 text-center mt-2">Cancelar</a>
                </form>
            </div>
        </div>
        <div class="alert alert-info mt-3">
            <small>
                <i class="bi bi-info-circle"></i> 
                El sistema garantiza que la suma total de balances siempre es cero. 
                Tu crédito mutuo permite saldo negativo hasta tu límite asignado.
            </small>
        </div>
    </div>
</div>

<?php include 'includes/footer.php'; ?>
