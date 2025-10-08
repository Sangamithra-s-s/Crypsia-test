const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');
const artifactPath = path.join(__dirname, '../../contract/artifacts/contracts/CrypsiaRegistry.sol/CrypsiaRegistry.json');
if (!fs.existsSync(artifactPath)) {
  console.warn('Contract artifact not found. Compile contracts in contract/ first.');
}
const ABI = fs.existsSync(artifactPath) ? JSON.parse(fs.readFileSync(artifactPath)).abi : [];

function initContract() {
  const rpc = process.env.RPC_URL || "http://127.0.0.1:8545";
  const provider = new ethers.providers.JsonRpcProvider(rpc);
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY || "0x".padEnd(66, '0'), provider);
  const addr = process.env.CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000";
  return new ethers.Contract(addr, ABI, wallet);
}

function formatBytes32(str) {
  return ethers.utils.formatBytes32String(str);
}

module.exports = { initContract, formatBytes32 };
