const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CrypsiaRegistry", function () {
  let Crypsia, crypsia, owner, farmer, distributor, regulator;

  beforeEach(async function () {
    [owner, farmer, distributor, regulator] = await ethers.getSigners();
    Crypsia = await ethers.getContractFactory("CrypsiaRegistry");
    crypsia = await Crypsia.deploy(owner.address);
    await crypsia.deployed();
    // grant roles
    const FARMER_ROLE = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("FARMER_ROLE"));
    const DISTRIBUTOR_ROLE = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("DISTRIBUTOR_ROLE"));
    const REGULATOR_ROLE = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("REGULATOR_ROLE"));
    await crypsia.grantUserRole(FARMER_ROLE, farmer.address);
    await crypsia.grantUserRole(DISTRIBUTOR_ROLE, distributor.address);
    await crypsia.grantUserRole(REGULATOR_ROLE, regulator.address);
  });

  it("register -> purchase -> verify flow", async function () {
    const batchId = ethers.utils.formatBytes32String("batch-1");
    await crypsia.connect(farmer).registerBatch(batchId, "Wheat", "ipfs://cid1", 100, 1000);
    const b1 = await crypsia.getBatch(batchId);
    expect(b1[2]).to.equal("Wheat");
    await crypsia.connect(distributor).recordPurchase(batchId, "rzp_txn_123");
    const b2 = await crypsia.getBatch(batchId);
    expect(Number(b2[6])).to.equal(1);
    await crypsia.connect(regulator).verifyBatch(batchId);
    const b3 = await crypsia.getBatch(batchId);
    expect(Number(b3[6])).to.equal(2);
  });
});
