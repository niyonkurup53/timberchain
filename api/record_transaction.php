<?php
require_once __DIR__ . '/../includes/bootstrap.php';
header('Content-Type: application/json');
if(!is_logged_in()){http_response_code(401);echo json_encode(['error'=>'Sign in required']);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST'){http_response_code(405);echo json_encode(['error'=>'POST required']);exit;}
verify_csrf();
$data=json_decode(file_get_contents('php://input'),true)??[];
$batchId=(int)($data['batch_id']??0);$tx=trim($data['tx_hash']??'');$kind=$data['kind']??'batch';
if(!$batchId||!preg_match('/^0x[a-fA-F0-9]{64}$/',$tx)||!in_array($kind,['batch','event'],true)){http_response_code(422);echo json_encode(['error'=>'Invalid transaction data']);exit;}
if($kind==='batch'){
$stmt=$pdo->prepare('UPDATE timber_batches SET blockchain_tx=?, blockchain_status=? WHERE id=? AND (blockchain_tx IS NULL OR blockchain_tx=?)');$stmt->execute([$tx,'Confirmed',$batchId,$tx]);
}else{
$eventId=(int)($data['event_id']??0);
if(!$eventId){http_response_code(422);echo json_encode(['error'=>'Event ID is required']);exit;}
$stmt=$pdo->prepare('UPDATE supply_events SET blockchain_tx=? WHERE id=? AND batch_id=? AND (blockchain_tx IS NULL OR blockchain_tx=?)');$stmt->execute([$tx,$eventId,$batchId,$tx]);
}
if($stmt->rowCount()!==1){http_response_code(404);echo json_encode(['error'=>'Matching record not found, or a different transaction is already saved']);exit;}
echo json_encode(['success'=>true]);
