# Browser contract configuration

For the local Hardhat workflow, `scripts/deploy.js` writes the new contract
address and compiled ABI to `assets/js/config.js` automatically. Run the deploy
command after the local node has started. If the node is restarted, deploy again
because its chain state is reset.

For another network, configure `chainId`, `chainName`, `rpcUrl`,
`contractAddress`, and `contractAbi` in `assets/js/config.js` using that
network's deployment output and artifact. This browser file is public. It may
contain the contract ABI and address, but must never contain a wallet private
key or provider secret.
