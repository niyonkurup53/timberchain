<?php $page_title = $page_title ?? 'TimberChain'; $user = current_user(); ?>
<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($page_title) ?></title><link rel="stylesheet" href="assets/css/style.css">
<script src="https://cdn.jsdelivr.net/npm/ethers@6.13.4/dist/ethers.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
</head><body>
<header class="topbar"><a class="brand" href="index.php"><span class="brand-mark">T</span> TimberChain</a>
<nav><?php if (is_logged_in()): ?><a href="dashboard.php">Dashboard</a><a href="forests.php">Forests</a><a href="batches.php">Timber batches</a><a href="verify.php">Verify</a><a href="logout.php">Sign out</a><?php else: ?><a href="verify.php">Verify batch</a><a href="login.php">Sign in</a><?php endif; ?></nav></header>
<main class="container">
<?php if ($f = get_flash()): ?><div class="alert <?= e($f['type']) ?>"><?= e($f['message']) ?></div><?php endif; ?>
