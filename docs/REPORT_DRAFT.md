# TimberChain: Blockchain-Based Timber Traceability

**Student:** [Enter your full name]  
**Course:** Blockchain and Web3 DApp Development  
**Public GitHub repository:** https://github.com/niyonkurup53/timberchain  
**Demonstration network:** Hardhat Local (chain ID `31337`)  
**Contract:** `TimberTraceability` at `0x5FbDB2315678afecb367f032d93F642f64180aa3`

> This is a report draft based on the implementation and local demonstration in
> this project. Replace bracketed fields, add the requested screenshots, and
> check every statement against your own work before submission. Demo records
> below are explicitly test data, not evidence of a real timber shipment.

## 1. Problem and proposed solution

Timber origin and supply-chain handoffs can be difficult for buyers and reviewers
to follow when records are kept in separate paper or database systems. TimberChain
provides a forest record, a unique timber batch code, a supply-chain timeline, and
a public QR-linked lookup page. The intended users are administrators and supply
chain participants who record forest, batch, transport, sawmill, or inspection
information, plus buyers who look up a batch.

The project records operational details in MySQL and anchors hashes of batch and
event records in a Solidity contract. Hash comparison can show that displayed
fields match the values previously anchored. It cannot prove that the original
claims or permit documents are truthful; those still require independent checks.

## 2. Blockchain justification

The local blockchain provides a shared, append-only place to anchor hashes and
timestamps for batch registration and supply events. Keeping detailed records in
MySQL makes the application easier to use, while anchoring hashes allows a later
integrity check without putting full records or personal information on chain.
The current contract restricts writes to its deployer, which is suitable for this
single-operator demonstration but not a multi-organization production workflow.

## 3. Architecture

```text
Browser + MetaMask + ethers.js  <---->  Solidity contract on Hardhat Local
          |                                      |
          | PHP forms / JSON transaction API     | batch/event hashes
          v                                      v
       PHP 8.2  <----------------------------  JSON-RPC
          |
          v
       MariaDB (users, forests, batches, supply events, transaction references)
          |
          +---- public verify.php lookup and QR-linked batch page
```

Forest, batch, event, and user records are stored in MariaDB. The contract stores
the keccak256 batch code key, a batch record hash, registration time, and an array
of event hashes with timestamps and recorder addresses. The PHP verification page
loads display data from MariaDB; its **Verify against blockchain** action reads
the configured contract over JSON-RPC and compares the batch and anchored event
hashes.

## 4. Technologies and configuration used

- PHP 8.2.37 with PDO and prepared MySQL queries, served by Apache in XAMPP.
- MariaDB 10.11.20, using the `users`, `forests`, `timber_batches`, and
  `supply_events` tables in `database/schema.sql`.
- Solidity compiler 0.8.26; the contract pragma is `^0.8.24`.
- Hardhat 2.30.0, local JSON-RPC URL `http://127.0.0.1:8545`, chain ID `31337`.
- ethers.js 6.13.4 in the browser, MetaMask, and QRCode.js 1.0.0.
- The local Hardhat test accounts are public test keys and must not be used on a
  live network.

## 5. Smart-contract design

`TimberTraceability` stores an immutable `owner`, `Batch` records in a mapping,
and arrays of `SupplyEvent` records keyed by `keccak256(bytes(batchCode))`.
`registerBatch` rejects an empty code, zero hash, and duplicate code. `recordSupplyEvent`
rejects unknown batches and zero hashes. Both write functions use `onlyOwner`.
`getBatch`, `getEventCount`, and `getSupplyEvent` provide read access. Solidity
events `BatchRegistered` and `SupplyEventRecorded` also emit the identifiers,
hashes, writer, and timestamp.

Batch hashing uses canonical JSON fields in this order: `batchCode`, `species`,
`quantityM3`, `harvestDate`. Event hashing uses `eventType`, `actorName`,
`fromLocation`, `toLocation`, and `details`. The same browser hashing functions
are used at submission and verification.

## 6. Frontend, backend, and Web3 integration

PHP sessions protect management pages. Forms include CSRF tokens. PDO prepared
statements save forests, batches, and supply events to MariaDB. The batch page
generates a QR code linking to `verify.php?code=...`.

On a batch page, MetaMask provides the signer and the app checks the configured
network and contract owner before writes. The browser hashes a batch or event,
submits it through ethers.js, waits for a mined receipt, then posts its transaction
hash to `api/record_transaction.php`. The public verification button uses the
configured RPC provider for read-only contract calls and compares hashes.

## 7. Local deployment and transaction evidence

The contract was deployed to the local Hardhat chain at:

- **Contract address:** `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- **Batch used in demonstration:** `DEMO-TIM-001`
- **Batch transaction:** `0xbd21709b5b47f8f4af61f647c6973dbd283db315f181f279756f639bdf6574a7`
- **Transport event transaction:** `0x781169852f2fcb0a145a9e261b76b60a1d62f9f93b749c602b4089a5819981ae`

The values above are from the local demo database and current Hardhat session.
Restarting the local node resets its chain. Re-deploy and capture fresh evidence
before presenting the values as current.

## 8. Testing and observed result

`npm test` completed with **6 passing** contract tests. The tests cover batch
registration and returned hash, empty code and zero-hash rejection, duplicate
rejection, event recording and returned fields, unknown batch and zero event hash
rejection, and owner-only write access.

In the browser demonstration, MetaMask connected as the contract owner, the batch
and one transport event were anchored, and public verification displayed:
“Verified: batch record hash matches the contract, and all 1 anchored event
hash(es) match.” The transport record was labelled as local demo data and not a
real timber movement.

## 9. Challenges and resolutions

The browser initially reported a network mismatch. The application was updated to
request switching to the configured chain and to add it when MetaMask does not
know it. The local Hardhat node must remain running, and the deployer account must
be selected for writes.

Hardhat first attempted to create a compiler cache outside the workspace and to
download solc. The project config now uses the installed solc-js 0.8.26 compiler
and keeps Hardhat cache/artifacts in the project. The contract test suite then ran
successfully offline.

## 10. Limitations and future work

The current contract has one writer, so organizations cannot independently
authorize their own steps. Future work could add role-based permissions, stronger
record schemas and versioning, issuer checks for permits, and deployment to a
shared test network. The application should also validate transaction receipts
server-side and receive a security review before use beyond a classroom demo.

## 11. Screenshots to include in the PDF

Insert genuine, readable captures from the actual run and label each one:

1. Dashboard and project title/problem context.
2. MetaMask showing the connected local account and Hardhat Local network.
3. Batch page with confirmed batch transaction.
4. Supply timeline with confirmed event transaction.
5. Public verification page showing the successful hash comparison.
6. Terminal output showing the deployed contract address and `6 passing` tests.

## 12. Originality and AI assistance

**Originality declaration:** [Write your own declaration of the work you personally
completed and confirm that you understand the code. Do not submit this placeholder.]

**AI assistance disclosure draft:** Codex was used to review the project, assist
with implementation and debugging, and prepare a technical report draft. [Adjust
this disclosure to match your institution’s required format and your own use.]
