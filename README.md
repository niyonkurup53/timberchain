# TimberChain — Blockchain-Based Timber Traceability System

A capstone-ready **working MVP** built with PHP/MySQL (XAMPP) and Solidity/Hardhat.
It demonstrates forest registration, timber batch registration, transport events,
sawmill processing records, public QR verification, and blockchain transaction
recording through MetaMask.

> This is a development/demo implementation. It does not independently prove that
> a forest permit or timber origin is genuine. Authorized users must verify source
> documents before entering data. Do not use real personal data or deploy with real
> funds without a security review.

## Architecture

- PHP 8+ / MySQL: users, forests, batches, transport and sawmill metadata.
- Solidity 0.8.26: batch registration and append-only supply-chain events
  (the contract pragma is `^0.8.24`).
- Hardhat: local Ethereum development network and deployment scripts.
- ethers.js + MetaMask: browser wallet and contract interaction.
- QR code: public link to `verify.php?code=...`.

The database stores application details. The contract stores a batch ID, an
on-chain record hash, registration timestamp, and event hashes. Avoid storing
private personal information on a public blockchain.

## Requirements

- Windows + XAMPP (Apache and MySQL)
- VS Code
- Node.js LTS and npm
- MetaMask browser extension

## 1. Install PHP application

1. Extract this folder into `C:\xampp\htdocs\timberchain`.
2. Start Apache and MySQL in XAMPP.
3. Open phpMyAdmin: http://localhost/phpmyadmin
4. Import `database/schema.sql` (Import tab), or run its SQL in the SQL tab.
5. Check `config/database.php`. Default XAMPP settings are:
   - host: `127.0.0.1`
   - database: `timberchain`
   - username: `root`
   - password: empty
6. Visit http://localhost/timberchain/

Default demo account after import:
- Email: `admin@timberchain.local`
- Password: `Password123!`

Change this password immediately for any non-demo use. The SQL uses a PHP
password hash for the demo account.

## 2. Start local blockchain

Open a terminal in `C:\xampp\htdocs\timberchain\blockchain`:

```bash
npm install
npx hardhat node
```

Keep that terminal running. It prints funded test accounts and private keys.
Never use those keys for real funds.

Open a second terminal in the same folder:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

The deploy script prints the contract address and automatically writes that
address and the compiled ABI into `assets/js/config.js` for the local app. Run
the deploy command again after restarting the local Hardhat node, because a
fresh node has a fresh chain state and contract address.

## 3. Configure MetaMask for local Hardhat

Add a network manually:
- Network name: Hardhat Local
- RPC URL: http://127.0.0.1:8545
- Chain ID: 31337
- Currency symbol: ETH

Import one of the **local-only** private keys printed by `npx hardhat node`.
Use this only for local testing.

## 4. Use the app

1. Open http://localhost/timberchain/
2. Sign in using the demo account.
3. Register a forest.
4. Register a timber batch. Use a unique batch code.
5. Connect MetaMask and choose **Register on blockchain**.
6. On the batch page, choose **Anchor event on blockchain** for each saved
   transport, sawmill, or inspection event. Each event hash and transaction
   reference is stored separately.
7. Use the QR code/link shown on the batch page, or open:
   `http://localhost/timberchain/verify.php?code=YOUR_BATCH_CODE`
8. On the public verification page, choose **Verify against blockchain** to
   compare the batch and anchored event hashes with the configured contract.

## 5. GitHub requirement

Create your own public repository and push meaningful commits as you develop:

```bash
git init
git add .
git commit -m "Initial TimberChain PHP and database structure"
git add blockchain
git commit -m "Add Solidity traceability contract and Hardhat setup"
git add .
git commit -m "Integrate wallet and supply chain workflow"
```

Then create a public GitHub repository and follow GitHub's instructions to add
the remote and push. Do not upload `.env`, private keys, passwords, or real data.

## Important configuration notes

- The PHP app can be browsed without blockchain configured; on-chain actions
  and blockchain verification require the local Hardhat node and the address/ABI
  written by the deploy script.
- Contract writes are owner-only. Use the same MetaMask account shown as the
  deployer in the local Hardhat terminal. The app reports an error if another
  account attempts a write.
- Hardhat uses the installed local solc-js 0.8.26 compiler, so compilation does
  not need to download a compiler after npm dependencies are installed.
- Batch hashes use the batch code, species, quantity, and harvest date. Event
  hashes use event type, actor, from/to locations, and details. The browser uses
  the same canonical field order for registration and public verification.
- For a Sepolia deployment, configure a Sepolia RPC URL and funded test wallet
  privately. Never put a wallet private key in frontend JavaScript.
- PHP APIs use session authentication and prepared SQL statements.
- This MVP intentionally keeps the contract owner as the only address allowed
  to register batches and append events. Extend role management before a wider demo.
- Run `npm test` from the `blockchain` folder and record its actual output in the
  report. The presence of test cases is not a test result.
