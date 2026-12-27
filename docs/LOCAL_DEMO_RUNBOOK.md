# Local demonstration runbook

Use this only with local demo data and a local Hardhat account. The Hardhat keys
are public test keys and must not be used with real funds.

## Start and deploy

1. Import `database/schema.sql` into MySQL and start Apache and MySQL in XAMPP.
2. In `blockchain`, run `npm install` once, then `npm test` and save the real
   output for the report.
3. Start a local node with `npx hardhat node`.
4. In another terminal, run `npx hardhat run scripts/deploy.js --network localhost`.
   The deployer address and deployed contract address appear in terminal output;
   the script also writes the browser config.
5. Add the Hardhat Local network to MetaMask (RPC `http://127.0.0.1:8545`, chain
   ID `31337`) and import the local account that deployed the contract.
6. Open `http://localhost/timberchain/`, sign in, then register a forest and batch.
7. Register the batch on chain, save one or more supply events, and anchor each
   event from the batch timeline.
8. Open the public verification URL and run **Verify against blockchain**.

## Evidence to capture for the report

Capture readable screenshots from your actual run. Include the terminal test
results, deployment address, MetaMask network and connected account, confirmed
batch transaction, confirmed event transaction, and successful public hash check.
Do not create screenshots by editing or fabricating result text. Record the
transaction hashes and contract address shown by your run.

## Resetting local-chain state

Stopping and restarting `hardhat node` resets the local chain. Deploy again and
use the newly generated browser config. Existing database transaction references
from the previous local chain will then refer to the old, reset chain and should
not be presented as current evidence. Use fresh demo batch codes for a clean run.
