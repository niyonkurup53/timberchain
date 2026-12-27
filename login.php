<?php
require_once __DIR__ . '/includes/bootstrap.php';
if (is_logged_in()) redirect('dashboard.php');
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $stmt = $pdo->prepare('SELECT id,name,email,password_hash,role FROM users WHERE email=? LIMIT 1');
    $stmt->execute([trim($_POST['email'] ?? '')]);
    $u = $stmt->fetch();
    if ($u && password_verify($_POST['password'] ?? '', $u['password_hash'])) {
        session_regenerate_id(true);
        $_SESSION['user_id']=(int)$u['id']; $_SESSION['user_name']=$u['name']; $_SESSION['user_role']=$u['role'];
        redirect('dashboard.php');
    }
    $error = 'Incorrect email or password.';
}
$page_title='Sign in | TimberChain'; require __DIR__.'/includes/header.php';
?>
<div class="login-box panel"><h1>Welcome back</h1><p class="muted">Sign in to manage forests and timber records.</p>
<?php if($error): ?><div class="alert error"><?=e($error)?></div><?php endif; ?>
<form method="post"><input type="hidden" name="csrf" value="<?=e(csrf_token())?>">
<div class="field"><label>Email</label><input type="email" name="email" required value="<?=e($_POST['email']??'admin@timberchain.local')?>"></div>
<div class="field" style="margin-top:14px"><label>Password</label><input type="password" name="password" required></div>
<button class="btn" style="margin-top:18px;width:100%">Sign in</button></form>
<p class="help">Demo: admin@timberchain.local </p></div>
<?php require __DIR__.'/includes/footer.php'; ?>
