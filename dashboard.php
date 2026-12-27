<?php
require_once __DIR__ . '/includes/bootstrap.php'; require_login();
$forests=(int)$pdo->query('SELECT COUNT(*) FROM forests')->fetchColumn();
$batches=(int)$pdo->query('SELECT COUNT(*) FROM timber_batches')->fetchColumn();
$events=(int)$pdo->query('SELECT COUNT(*) FROM supply_events')->fetchColumn();
$recent=$pdo->query('SELECT b.*,f.name forest_name FROM timber_batches b LEFT JOIN forests f ON f.id=b.forest_id ORDER BY b.created_at DESC LIMIT 8')->fetchAll();
$page_title='Dashboard | TimberChain'; require __DIR__.'/includes/header.php';
?>
<div class="page-head"><div><h1>Dashboard</h1><p class="muted">Welcome, <?=e(current_user()['name'])?>. Here is your traceability overview.</p></div><a class="btn" href="batches.php?action=new">+ Register timber batch</a></div>
<div class="stats"><div class="panel stat"><strong><?=$forests?></strong><span>Registered forests</span></div><div class="panel stat"><strong><?=$batches?></strong><span>Timber batches</span></div><div class="panel stat"><strong><?=$events?></strong><span>Supply-chain events</span></div></div>
<div class="panel"><h2>Recent timber batches</h2><div class="table-wrap"><table><thead><tr><th>Batch code</th><th>Forest</th><th>Species</th><th>Quantity (m³)</th><th>Status</th><th></th></tr></thead><tbody>
<?php foreach($recent as $b): ?><tr><td><?=e($b['batch_code'])?></td><td><?=e($b['forest_name']??'—')?></td><td><?=e($b['species'])?></td><td><?=e($b['quantity_m3'])?></td><td><span class="badge"><?=e($b['status'])?></span></td><td><a href="batch.php?id=<?=$b['id']?>">View</a></td></tr><?php endforeach; ?>
<?php if(!$recent): ?><tr><td colspan="6" class="empty">No batches yet. Register a forest, then create your first batch.</td></tr><?php endif; ?>
</tbody></table></div></div>
<?php require __DIR__.'/includes/footer.php'; ?>
