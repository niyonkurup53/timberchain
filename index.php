<?php
require_once __DIR__ . '/includes/bootstrap.php';
if (is_logged_in()) redirect('dashboard.php');
$page_title = 'TimberChain | Trace timber with confidence';
require __DIR__ . '/includes/header.php';
?>
<section class="hero">
  <div class="hero-copy">
    <span class="eyebrow">BLOCKCHAIN-POWERED TRACEABILITY</span>
    <h1>Know where your timber comes from.</h1>
    <p>Register timber batches, document each supply-chain handoff, and let buyers verify a batch history using a QR code.</p>
    <div class="actions"><a class="btn" href="login.php">Sign in to dashboard</a><a class="btn btn-light" href="verify.php">Verify a timber batch</a></div>
  </div>
  <div class="hero-card">
    <div class="mini-label">TRACEABILITY FLOW</div>
    <div class="flow-step"><span>01</span><div><b>Forest</b><small>Origin and permit details</small></div></div>
    <div class="flow-step"><span>02</span><div><b>Timber batch</b><small>Unique code and QR identity</small></div></div>
    <div class="flow-step"><span>03</span><div><b>Transportation</b><small>Documented movement</small></div></div>
    <div class="flow-step"><span>04</span><div><b>Sawmill / buyer</b><small>Receipt and verification</small></div></div>
    <p class="muted">Blockchain events provide a tamper-evident record of submitted data.</p>
  </div>
</section>
<section class="feature-grid">
  <article class="feature"><div class="feature-icon">⌂</div><h3>Forest records</h3><p>Keep a record of forest locations, owners and permit references.</p></article>
  <article class="feature"><div class="feature-icon">▦</div><h3>QR verification</h3><p>Give each batch a unique public verification page.</p></article>
  <article class="feature"><div class="feature-icon">◈</div><h3>Blockchain history</h3><p>Anchor batch and movement records to a smart contract.</p></article>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
