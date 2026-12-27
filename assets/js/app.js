(function () {
  'use strict';

  const cfg = window.TIMBERCHAIN_CONFIG || {};
  let signer;
  let contract;
  const byId = (id) => document.getElementById(id);

  function batchRecordHash(batch) {
    const record = {
      batchCode: String(batch.code),
      species: String(batch.species),
      quantityM3: String(batch.quantity),
      harvestDate: String(batch.harvestDate || '')
    };
    return ethers.keccak256(ethers.toUtf8Bytes(JSON.stringify(record)));
  }

  function eventRecordHash(event) {
    const record = {
      eventType: String(event.eventType),
      actorName: String(event.actorName),
      fromLocation: String(event.fromLocation || ''),
      toLocation: String(event.toLocation || ''),
      details: String(event.details || '')
    };
    return ethers.keccak256(ethers.toUtf8Bytes(JSON.stringify(record)));
  }

  function makeReadContract() {
    if (!cfg.contractAddress || !Array.isArray(cfg.contractAbi) || !cfg.contractAbi.length) {
      throw new Error('Contract not configured. Start the local Hardhat node and deploy the contract.');
    }
    const provider = new ethers.JsonRpcProvider(cfg.rpcUrl);
    return new ethers.Contract(cfg.contractAddress, cfg.contractAbi, provider);
  }

  async function connectWallet() {
    if (!window.ethereum) throw new Error('MetaMask is not installed. Install the MetaMask browser extension.');
    if (!cfg.contractAddress || !Array.isArray(cfg.contractAbi) || !cfg.contractAbi.length) {
      throw new Error('Contract not configured. Start the local Hardhat node and deploy the contract.');
    }
    let provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send('eth_requestAccounts', []);
    let network = await provider.getNetwork();
    if (Number(network.chainId) !== Number(cfg.chainId)) {
      const chainIdHex = ethers.toBeHex(Number(cfg.chainId));
      try {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: chainIdHex }]
        });
      } catch (switchError) {
        if (Number(switchError.code) !== 4902) {
          throw new Error('MetaMask is on chain ' + network.chainId + '. Switch to ' + cfg.chainName + ' (chain ID ' + cfg.chainId + ') and retry.');
        }
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: chainIdHex,
            chainName: cfg.chainName,
            rpcUrls: [cfg.rpcUrl],
            nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }
          }]
        });
      }
      provider = new ethers.BrowserProvider(window.ethereum);
      network = await provider.getNetwork();
      if (Number(network.chainId) !== Number(cfg.chainId)) {
        throw new Error('MetaMask still reports chain ID ' + network.chainId + '; expected ' + cfg.chainId + '. Check the Hardhat node at ' + cfg.rpcUrl + '.');
      }
    }
    signer = await provider.getSigner();
    contract = new ethers.Contract(cfg.contractAddress, cfg.contractAbi, signer);
    const address = await signer.getAddress();
    const status = byId('walletStatus');
    const owner = await contract.owner();
    if (status) status.textContent = ethers.getAddress(address) === ethers.getAddress(owner)
      ? 'Connected as contract owner: ' + address
      : 'Connected: ' + address + ' (this contract allows writes only from its owner)';
    return address;
  }

  async function saveTransaction(payload) {
    const csrf = document.querySelector('input[name="csrf"]')?.value || '';
    const response = await fetch('api/record_transaction.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) throw new Error(data.error || 'Could not save the confirmed transaction reference.');
  }

  async function requireContractOwner() {
    const address = await signer.getAddress();
    const owner = await contract.owner();
    if (ethers.getAddress(address) !== ethers.getAddress(owner)) {
      throw new Error('Use the MetaMask account that deployed this contract. Only its owner can write.');
    }
  }

  const connectButton = byId('connectWallet');
  if (connectButton) {
    connectButton.addEventListener('click', async () => {
      try { await connectWallet(); } catch (error) { alert(error.message || String(error)); }
    });
  }

  const registerButton = byId('registerChain');
  if (registerButton) {
    registerButton.addEventListener('click', async () => {
      const output = byId('chainResult');
      registerButton.disabled = true;
      try {
        if (!contract) await connectWallet();
        await requireContractOwner();
        const batch = window.TIMBER_BATCH;
        const existing = await contract.getBatch(batch.code);
        if (existing.exists) throw new Error('This batch code is already registered on this contract.');
        const hash = batchRecordHash(batch);
        const tx = await contract.registerBatch(batch.code, hash);
        output.textContent = 'Waiting for confirmation: ' + tx.hash;
        await tx.wait();
        await saveTransaction({ batch_id: batch.id, tx_hash: tx.hash, kind: 'batch' });
        output.textContent = 'Confirmed on chain and saved. Transaction: ' + tx.hash;
      } catch (error) {
        output.textContent = error.shortMessage || error.message || String(error);
      } finally {
        registerButton.disabled = false;
      }
    });
  }

  document.querySelectorAll('.anchorEvent').forEach((button) => {
    button.addEventListener('click', async () => {
      const output = byId('eventResult-' + button.dataset.eventid);
      button.disabled = true;
      try {
        if (!contract) await connectWallet();
        await requireContractOwner();
        const batch = window.TIMBER_BATCH;
        const event = (window.TIMBER_EVENTS || []).find((item) => String(item.id) === button.dataset.eventid);
        if (!event) throw new Error('Event data is missing. Reload this batch page and try again.');
        const registered = await contract.getBatch(batch.code);
        if (!registered.exists) throw new Error('Register this batch on the blockchain before anchoring events.');
        const tx = await contract.recordSupplyEvent(batch.code, eventRecordHash(event));
        output.textContent = 'Waiting for confirmation: ' + tx.hash;
        await tx.wait();
        await saveTransaction({ batch_id: batch.id, event_id: event.id, tx_hash: tx.hash, kind: 'event' });
        output.textContent = 'Confirmed on chain and saved. Transaction: ' + tx.hash;
        button.textContent = 'Anchored';
        button.disabled = true;
      } catch (error) {
        output.textContent = error.shortMessage || error.message || String(error);
        button.disabled = false;
      }
    });
  });

  const verifyButton = byId('verifyBlockchain');
  if (verifyButton) {
    verifyButton.addEventListener('click', async () => {
      const output = byId('blockchainVerification');
      verifyButton.disabled = true;
      output.textContent = 'Reading the configured blockchain…';
      try {
        const batch = window.TIMBER_VERIFY;
        const chain = makeReadContract();
        const stored = await chain.getBatch(batch.code);
        if (!stored.exists) throw new Error('No matching batch is registered in the configured contract.');
        const expectedBatchHash = batchRecordHash(batch);
        if (stored.recordHash.toLowerCase() !== expectedBatchHash.toLowerCase()) {
          throw new Error('The on-chain batch hash does not match the displayed database record.');
        }
        const chainCount = Number(await chain.getEventCount(batch.code));
        const expectedEventHashes = (batch.events || []).filter((event) => event.blockchainTx).map(eventRecordHash).sort();
        if (chainCount !== expectedEventHashes.length) {
          throw new Error('The contract has ' + chainCount + ' events, while the database has ' + expectedEventHashes.length + ' anchored event references.');
        }
        const chainHashes = [];
        for (let index = 0; index < chainCount; index += 1) {
          const item = await chain.getSupplyEvent(batch.code, index);
          chainHashes.push(item.eventHash.toLowerCase());
        }
        chainHashes.sort();
        if (chainHashes.some((hash, index) => hash !== expectedEventHashes[index]?.toLowerCase())) {
          throw new Error('One or more on-chain event hashes do not match the anchored database events.');
        }
        output.textContent = 'Verified: batch record hash matches the contract, and all ' + chainCount + ' anchored event hash(es) match.';
      } catch (error) {
        output.textContent = error.shortMessage || error.message || String(error);
      } finally {
        verifyButton.disabled = false;
      }
    });
  }

  const qr = byId('qrcode');
  if (qr && window.TIMBER_BATCH && window.QRCode) {
    new QRCode(qr, { text: window.TIMBER_BATCH.publicUrl, width: 150, height: 150 });
  }
})();
