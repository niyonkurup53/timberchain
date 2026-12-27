<?php
require_once __DIR__ . '/includes/bootstrap.php'; require_login();
$error='';
if($_SERVER['REQUEST_METHOD']==='POST'){verify_csrf();
$code=strtoupper(trim($_POST['batch_code']??''));$forest=(int)($_POST['forest_id']??0);$species=trim($_POST['species']??'');$qty=trim($_POST['quantity_m3']??'');$harvest=trim($_POST['harvest_date']??'');$notes=trim($_POST['notes']??'');
if($code && $forest && $species && is_numeric($qty) && (float)$qty>0){
try{$s=$pdo->prepare("INSERT INTO timber_batches(batch_code,forest_id,species,quantity_m3,harvest_date,notes,status,created_by) VALUES(?,?,?,?,?,?, 'Registered',?)");$s->execute([$code,$forest,$species,$qty,$harvest?:null,$notes,current_user()['id']]);flash('Batch created. Open it to generate a QR code and register it on-chain.');redirect('batch.php?id='.$pdo->lastInsertId());}catch(PDOException $e){$error='Could not save batch. Check that the batch code is unique.';}
}else{$error='Complete all required fields and enter a quantity greater than zero.';}}
$forests=$pdo->query('SELECT id,name FROM forests ORDER BY name')->fetchAll();
$rows=$pdo->query('SELECT b.*,f.name forest_name FROM timber_batches b LEFT JOIN forests f ON f.id=b.forest_id ORDER BY b.id DESC')->fetchAll();
$page_title='Timber batches | TimberChain';require __DIR__.'/includes/header.php';
?>
<div class="page-head"><div><h1>Timber batches</h1><p class="muted">Create a unique digital identity for every timber batch.</p></div></div>
<div class="panel"><h2>Register a timber batch</h2><?php if($error):?><div class="alert error"><?=e($error)?></div><?php endif;?>
<?php if(!$forests):?><p class="alert">Register a forest before creating a timber batch.</p><?php else:?>
<form method="post"><input type="hidden" name="csrf" value="<?=e(csrf_token())?>"><div class="form-grid">
<div class="field"><label>Unique batch code *</label><input name="batch_code" required placeholder="e.g. RW-TIM-0001"></div>
<div class="field"><label>Forest *</label><select name="forest_id" required><option value="">Choose forest</option><?php foreach($forests as $f):?><option value="<?=$f['id']?>"><?=e($f['name'])?></option><?php endforeach;?></select></div>
<div class="field"><label>Timber species *</label><input name="species" required placeholder="e.g. Eucalyptus"></div>
<div class="field"><label>Quantity (m³) *</label><input type="number" name="quantity_m3" min="0.001" step="0.001" required></div>
<div class="field"><label>Harvest date</label><input type="date" name="harvest_date"></div>
<div class="field full"><label>Notes</label><textarea name="notes"></textarea></div></div><button class="btn" style="margin-top:16px">Create batch</button></form><?php endif;?></div>
<div class="panel"><h2>All batches</h2><div class="table-wrap"><table><tr><th>Batch code</th><th>Forest</th><th>Species</th><th>Quantity</th><th>Status</th><th></th></tr><?php foreach($rows as $r):?><tr><td><?=e($r['batch_code'])?></td><td><?=e($r['forest_name']??'—')?></td><td><?=e($r['species'])?></td><td><?=e($r['quantity_m3'])?> m³</td><td><span class="badge"><?=e($r['status'])?></span></td><td><a href="batch.php?id=<?=$r['id']?>">Details</a></td></tr><?php endforeach;?><?php if(!$rows):?><tr><td colspan="6" class="empty">No timber batches found.</td></tr><?php endif;?></table></div></div>
<?php require __DIR__.'/includes/footer.php'; ?>
