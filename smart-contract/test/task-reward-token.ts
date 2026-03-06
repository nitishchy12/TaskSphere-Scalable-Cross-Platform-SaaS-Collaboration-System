import { expect } from "chai";
import { ethers } from "hardhat";

describe("TaskRewardToken", () => {
  it("mints rewards when contribution is recorded", async () => {
    const [owner, member] = await ethers.getSigners();
    const token = await ethers.deployContract("TaskRewardToken", [owner.address]);

    await token.recordContribution(member.address, 12);
    const balance = await token.balanceOf(member.address);

    expect(balance).to.equal(ethers.parseEther("12"));
  });
});
