const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const Contract = await hre.ethers.getContractFactory("TimberTraceability");
  const contract = await Contract.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  const artifact = await hre.artifacts.readArtifact("TimberTraceability");
  console.log("TimberTraceability deployed to:", address);

  if (hre.network.name === "localhost") {
    const configPath = path.resolve(__dirname, "../../assets/js/config.js");
    const config = {
      chainId: Number(hre.network.config.chainId),
      chainName: "Hardhat Local",
      rpcUrl: "http://127.0.0.1:8545",
      contractAddress: address,
      contractAbi: artifact.abi
    };
    fs.writeFileSync(configPath, "window.TIMBERCHAIN_CONFIG = " + JSON.stringify(config, null, 2) + ";\n");
    console.log("Browser configuration updated:", configPath);
  } else {
    console.log("Set the browser chain configuration for this network before using the frontend.");
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
