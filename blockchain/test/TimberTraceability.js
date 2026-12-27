const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TimberTraceability", function () {
  async function deploy() {
    const [owner, other] = await ethers.getSigners();
    const C = await ethers.getContractFactory("TimberTraceability");
    const c = await C.deploy();
    return { c, owner, other };
  }

  it("registers a batch and exposes its hash", async function () {
    const { c } = await deploy();
    const hash = ethers.keccak256(ethers.toUtf8Bytes("batch-record"));
    await c.registerBatch("RW-TIM-0001", hash);
    const result = await c.getBatch("RW-TIM-0001");
    expect(result.recordHash).to.equal(hash);
    expect(result.exists).to.equal(true);
    expect(result.registeredAt).to.be.greaterThan(0n);
  });

  it("rejects empty batch codes and zero record hashes", async function () {
    const { c } = await deploy();
    const hash = ethers.keccak256(ethers.toUtf8Bytes("record"));
    await expect(c.registerBatch("", hash)).to.be.revertedWith("Batch code required");
    await expect(c.registerBatch("RW-TIM-0001", ethers.ZeroHash)).to.be.revertedWith("Record hash required");
  });

  it("prevents duplicate batch codes", async function () {
    const { c } = await deploy();
    const hash = ethers.keccak256(ethers.toUtf8Bytes("record"));
    await c.registerBatch("RW-TIM-0001", hash);
    await expect(c.registerBatch("RW-TIM-0001", hash)).to.be.revertedWith("Batch already registered");
  });

  it("allows owner to record an event for a known batch", async function () {
    const { c, owner } = await deploy();
    const hash = ethers.keccak256(ethers.toUtf8Bytes("record"));
    const eventHash = ethers.keccak256(ethers.toUtf8Bytes("transport-event"));
    await c.registerBatch("RW-TIM-0002", hash);
    await c.recordSupplyEvent("RW-TIM-0002", eventHash);
    expect(await c.getEventCount("RW-TIM-0002")).to.equal(1);
    const recorded = await c.getSupplyEvent("RW-TIM-0002", 0);
    expect(recorded.eventHash).to.equal(eventHash);
    expect(recorded.recordedBy).to.equal(owner.address);
    expect(recorded.recordedAt).to.be.greaterThan(0n);
  });

  it("rejects events for unknown batches and zero event hashes", async function () {
    const { c } = await deploy();
    const hash = ethers.keccak256(ethers.toUtf8Bytes("event"));
    await expect(c.recordSupplyEvent("RW-TIM-404", hash)).to.be.revertedWith("Unknown batch");
    await c.registerBatch("RW-TIM-0004", ethers.keccak256(ethers.toUtf8Bytes("record")));
    await expect(c.recordSupplyEvent("RW-TIM-0004", ethers.ZeroHash)).to.be.revertedWith("Event hash required");
  });

  it("rejects writes from non-owner addresses", async function () {
    const { c, other } = await deploy();
    const hash = ethers.keccak256(ethers.toUtf8Bytes("record"));
    await expect(c.connect(other).registerBatch("RW-TIM-0003", hash)).to.be.revertedWith("Only contract owner");
    await c.registerBatch("RW-TIM-0003", hash);
    await expect(c.connect(other).recordSupplyEvent("RW-TIM-0003", hash)).to.be.revertedWith("Only contract owner");
  });
});
