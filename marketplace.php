<?php
session_start();
require_once 'config/db.php';

if (!isset($_SESSION['user_id'])) {
    header("Location: auth.php");
    exit;
}

$user_id = $_SESSION['user_id'];
$categories = ['Servicios', 'Productos', 'Saberes', 'Otros'];
$category_filter = isset($_GET['category']) ? $_GET['category'] : '';

// Manejar publicación de anuncio
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['create_listing'])) {
    $title = trim($_POST['title']);
    $desc = trim($_POST['description']);
    $price = filter_var($_POST['price'], FILTER_VALIDATE_FLOAT);
    $cat = $_POST['category'];
    $type = $_POST['type']; // offer / request

    if ($title && $price && $cat) {
        $stmt = $pdo->prepare("INSERT INTO listings (user_id, title, description, price, category, type) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$user_id, $title, $desc, $price, $cat, $type]);
        $_SESSION['success'] = "Anuncio publicado correctamente.";
        header("Location: marketplace.php");
        exit;
    }
}

// Construir consulta con filtros
$sql = "SELECT l.*, u.username FROM listings l JOIN users u ON l.user_id = u.id WHERE l.active = 1";
$params = [];

if ($category_filter && in_array($category_filter, $categories)) {
    $sql .= " AND l.category = ?";
    $params[] = $category_filter;
}

$sql .= " ORDER BY l.created_at DESC";
$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$listings = $stmt->fetchAll();

include 'includes/header.php';
?>

<div class="row">
    <!-- Sidebar / Filtros y Formulario -->
    <div class="col-md-3">
        <div class="card mb-4">
            <div class="card-header">Filtros</div>
            <div class="list-group list-group-flush">
                <a href="marketplace.php" class="list-group-item list-group-item-action <?= $category_filter == '' ? 'active' : '' ?>">Ver Todo</a>
                <?php foreach($categories as $cat): ?>
                    <a href="marketplace.php?category=<?= urlencode($cat) ?>" class="list-group-item list-group-item-action <?= $category_filter == $cat ? 'active' : '' ?>">
                        <?= htmlspecialchars($cat) ?>
                    </a>
                <?php endforeach; ?>
            </div>
        </div>

        <button class="btn btn-primary w-100 mb-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapseExample">
            + Publicar Anuncio
        </button>

        <div class="collapse mb-4" id="collapseExample">
            <div class="card card-body">
                <form method="POST" action="marketplace.php">
                    <input type="hidden" name="create_listing" value="1">
                    <div class="mb-2">
                        <label>Título</label>
                        <input type="text" name="title" class="form-control form-control-sm" required>
                    </div>
                    <div class="mb-2">
                        <label>Tipo</label>
                        <select name="type" class="form-select form-select-sm">
                            <option value="offer">Ofrezco</option>
                            <option value="request">Necesito</option>
                        </select>
                    </div>
                    <div class="mb-2">
                        <label>Categoría</label>
                        <select name="category" class="form-select form-select-sm">
                            <?php foreach($categories as $cat): echo "<option value='$cat'>$cat</option>"; endforeach; ?>
                        </select>
                    </div>
                    <div class="mb-2">
                        <label>Precio ($AN)</label>
                        <input type="number" name="price" step="0.01" class="form-control form-control-sm" required>
                    </div>
                    <div class="mb-2">
                        <label>Descripción</label>
                        <textarea name="description" class="form-control form-control-sm" rows="2"></textarea>
                    </div>
                    <button type="submit" class="btn btn-sm btn-success w-100">Publicar</button>
                </form>
            </div>
        </div>
    </div>

    <!-- Resultados -->
    <div class="col-md-9">
        <h2 class="mb-4">Mercado Comunitario</h2>
        <div class="row">
            <?php if (count($listings) > 0): ?>
                <?php foreach($listings as $item): ?>
                    <div class="col-md-6 mb-4">
                        <div class="card h-100 <?= $item['type'] == 'request' ? 'border-warning' : 'border-success' ?>">
                            <div class="card-header d-flex justify-content-between align-items-center bg-transparent">
                                <span class="badge <?= $item['type'] == 'request' ? 'bg-warning text-dark' : 'bg-success' ?>">
                                    <?= $item['type'] == 'offer' ? 'OFERTA' : 'DEMANDA' ?>
                                </span>
                                <small class="text-muted"><?= htmlspecialchars($item['category']) ?></small>
                            </div>
                            <div class="card-body">
                                <h5 class="card-title"><?= htmlspecialchars($item['title']) ?></h5>
                                <h6 class="card-subtitle mb-2 text-primary">$AN <?= number_format($item['price'], 2) ?></h6>
                                <p class="card-text"><?= htmlspecialchars($item['description']) ?></p>
                            </div>
                            <div class="card-footer bg-transparent d-flex justify-content-between align-items-center">
                                <small class="text-muted">Por: <?= htmlspecialchars($item['username']) ?></small>
                                <?php if ($item['user_id'] != $user_id): ?>
                                    <a href="transfer.php?to=<?= urlencode($item['username']) ?>" class="btn btn-sm btn-outline-primary">Contactar / Pagar</a>
                                <?php else: ?>
                                    <span class="badge bg-secondary">Es tuyo</span>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php else: ?>
                <div class="col-12"><p class="text-muted">No hay anuncios en esta categoría.</p></div>
            <?php endif; ?>
        </div>
    </div>
</div>

<?php include 'includes/footer.php'; ?>
