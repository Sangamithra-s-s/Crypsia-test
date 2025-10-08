const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with:", deployer.address);
  const Crypsia = await hre.ethers.getContractFactory("CrypsiaRegistry");
  const registry = await Crypsia.deploy(deployer.address);
  await registry.deployed();
  console.log("CrypsiaRegistry deployed to:", registry.address);

  const Escrow = await hre.ethers.getContractFactory("CrypsiaEscrow");
  const escrow = await Escrow.deploy(deployer.address);
  await escrow.deployed();
  console.log("CrypsiaEscrow deployed to:", escrow.address);
}

main().catch((err) => { console.error(err); process.exitCode = 1; });
