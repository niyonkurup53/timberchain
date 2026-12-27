<?php
require_once __DIR__ . '/includes/bootstrap.php'; require_login();
$error='';
if($_SERVER['REQUEST_METHOD']==='POST'){verify_csrf();
$name=trim($_POST['name']??'');$owner=trim($_POST['owner_name']??'');$location=trim($_POST['location']??'');$permit=trim($_POST['permit_reference']??'');$area=trim($_POST['area_hectares']??'');
if($name && $owner && $location){$s=$pdo->prepare('INSERT INTO forests(name,owner_name,location,permit_reference,area_hectares,created_by) VALUES(?,?,?,?,?,?)');$s->execute([$name,$owner,$location,$permit,$area!==''?$area:null,current_user()['id']]);flash('Forest registered successfully.');redirect('forests.php');}else{$error='Complete the required fields.';}}
$rows=$pdo->query('SELECT * FROM forests ORDER BY id DESC')->fetchAll();
$page_title='Forests | TimberChain';require __DIR__.'/includes/header.php';
?>
<div class="page-head"><div><h1>Forest management</h1><p class="muted">Register forest origins and permit references.</p></div></div>
<div class="panel"><h2>Register a forest</h2><?php if($error):?><div class="alert error"><?=e($error)?></div><?php endif;?>
<form method="post"><input type="hidden" name="csrf" value="<?=e(csrf_token())?>"><div class="form-grid">
<div class="field"><label>Forest name *</label><input name="name" required></div><div class="field"><label>Owner name *</label><input name="owner_name" required></div>
<div class="field"><label>Location / District *</label><input name="location" required placeholder="e.g. Huye District"></div><div class="field"><label>Permit reference</label><input name="permit_reference"></div>
<div class="field"><label>Area (hectares)</label><input type="number" step="0.01" min="0" name="area_hectares"></div></div><button class="btn" style="margin-top:16px">Save forest</button></form></div>
<div class="panel"><h2>Registered forests</h2><div class="table-wrap"><table><tr><th>Name</th><th>Owner</th><th>Location</th><th>Permit ref.</th><th>Area (ha)</th></tr><?php foreach($rows as $r):?><tr><td><?=e($r['name'])?></td><td><?=e($r['owner_name'])?></td><td><?=e($r['location'])?></td><td><?=e($r['permit_reference']?:'—')?></td><td><?=e($r['area_hectares']?:'—')?></td></tr><?php endforeach;?><?php if(!$rows):?><tr><td colspan="5" class="empty">No forests registered.</td></tr><?php endif;?></table></div></div>
<?php require __DIR__.'/includes/footer.php'; ?>
