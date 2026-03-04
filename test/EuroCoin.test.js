import { expect } from "chai";
import hre from "hardhat";
const { ethers } = hre;

describe("EuroCoin", function () {
  let EuroCoin;
  let euroCoin;
  let owner;
  let addr1;
  let addr2;
  let addrs;

  const INITIAL_SUPPLY = ethers.parseUnits("1000000000", 18); // 1 billion EURC

  beforeEach(async function () {
    [owner, addr1, addr2, ...addrs] = await ethers.getSigners();
    EuroCoin = await ethers.getContractFactory("EuroCoin");
    euroCoin = await EuroCoin.deploy(owner.address);
    await euroCoin.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await euroCoin.owner()).to.equal(owner.address);
    });

    it("Should assign the total supply of tokens to the owner", async function () {
      const ownerBalance = await euroCoin.balanceOf(owner.address);
      expect(await euroCoin.totalSupply()).to.equal(ownerBalance);
      expect(ownerBalance).to.equal(INITIAL_SUPPLY);
    });

    it("Should have correct name and symbol", async function () {
      expect(await euroCoin.name()).to.equal("EuroCoin");
      expect(await euroCoin.symbol()).to.equal("EURC");
    });

    it("Should have correct decimals", async function () {
      expect(await euroCoin.decimals()).to.equal(18);
    });

    it("Should emit TokensMinted event on deployment", async function () {
      await expect(euroCoin.deploymentTransaction())
        .to.emit(euroCoin, "TokensMinted")
        .withArgs(owner.address, INITIAL_SUPPLY);
    });
  });

  describe("Transactions", function () {
    const transferAmount = ethers.parseUnits("1000", 18);

    it("Should transfer tokens between accounts", async function () {
      await euroCoin.transfer(addr1.address, transferAmount);
      const addr1Balance = await euroCoin.balanceOf(addr1.address);
      expect(addr1Balance).to.equal(transferAmount);

      await euroCoin.connect(addr1).transfer(addr2.address, transferAmount);
      const addr2Balance = await euroCoin.balanceOf(addr2.address);
      expect(addr2Balance).to.equal(transferAmount);
    });

    it("Should fail if sender doesn't have enough tokens", async function () {
      const initialOwnerBalance = await euroCoin.balanceOf(owner.address);
      await expect(
        euroCoin.connect(addr1).transfer(owner.address, 1)
      ).to.be.revertedWithCustomError(euroCoin, "ERC20InsufficientBalance");

      expect(await euroCoin.balanceOf(owner.address)).to.equal(initialOwnerBalance);
    });

    it("Should update balances after transfers", async function () {
      const initialOwnerBalance = await euroCoin.balanceOf(owner.address);

      await euroCoin.transfer(addr1.address, transferAmount);
      await euroCoin.transfer(addr2.address, transferAmount);

      const finalOwnerBalance = await euroCoin.balanceOf(owner.address);
      expect(finalOwnerBalance).to.equal(initialOwnerBalance - transferAmount * 2n);

      const addr1Balance = await euroCoin.balanceOf(addr1.address);
      expect(addr1Balance).to.equal(transferAmount);

      const addr2Balance = await euroCoin.balanceOf(addr2.address);
      expect(addr2Balance).to.equal(transferAmount);
    });

    it("Should emit Transfer events", async function () {
      await expect(euroCoin.transfer(addr1.address, transferAmount))
        .to.emit(euroCoin, "Transfer")
        .withArgs(owner.address, addr1.address, transferAmount);
    });
  });

  describe("Minting", function () {
    const mintAmount = ethers.parseUnits("5000", 18);

    it("Should allow owner to mint tokens", async function () {
      const initialSupply = await euroCoin.totalSupply();
      await euroCoin.mint(addr1.address, mintAmount);
      
      expect(await euroCoin.totalSupply()).to.equal(initialSupply + mintAmount);
      expect(await euroCoin.balanceOf(addr1.address)).to.equal(mintAmount);
    });

    it("Should not allow non-owner to mint tokens", async function () {
      await expect(
        euroCoin.connect(addr1).mint(addr1.address, mintAmount)
      ).to.be.revertedWithCustomError(euroCoin, "OwnableUnauthorizedAccount");
    });

    it("Should emit TokensMinted event", async function () {
      await expect(euroCoin.mint(addr1.address, mintAmount))
        .to.emit(euroCoin, "TokensMinted")
        .withArgs(addr1.address, mintAmount);
    });

    it("Should not allow minting when contract is paused", async function () {
      await euroCoin.pause();
      await expect(
        euroCoin.mint(addr1.address, mintAmount)
      ).to.be.revertedWithCustomError(euroCoin, "EnforcedPause");
    });
  });

  describe("Burning", function () {
    const burnAmount = ethers.parseUnits("100", 18);

    beforeEach(async function () {
      // Transfer some tokens to addr1 for burning tests
      await euroCoin.transfer(addr1.address, burnAmount * 2n);
    });

    it("Should allow any user to burn their own tokens", async function () {
      const initialBalance = await euroCoin.balanceOf(addr1.address);
      const initialSupply = await euroCoin.totalSupply();

      await euroCoin.connect(addr1).burn(burnAmount);

      expect(await euroCoin.balanceOf(addr1.address)).to.equal(initialBalance - burnAmount);
      expect(await euroCoin.totalSupply()).to.equal(initialSupply - burnAmount);
    });

    it("Should emit TokensBurned event", async function () {
      await expect(euroCoin.connect(addr1).burn(burnAmount))
        .to.emit(euroCoin, "TokensBurned")
        .withArgs(addr1.address, burnAmount);
    });

    it("Should not allow burning more tokens than balance", async function () {
      const balance = await euroCoin.balanceOf(addr1.address);
      await expect(
        euroCoin.connect(addr1).burn(balance + 1n)
      ).to.be.revertedWithCustomError(euroCoin, "ERC20InsufficientBalance");
    });

    it("Should not allow burning when contract is paused", async function () {
      await euroCoin.pause();
      await expect(
        euroCoin.connect(addr1).burn(burnAmount)
      ).to.be.revertedWithCustomError(euroCoin, "EnforcedPause");
    });
  });

  describe("Pausable", function () {
    it("Should allow owner to pause and unpause", async function () {
      await euroCoin.pause();
      expect(await euroCoin.paused()).to.be.true;

      await euroCoin.unpause();
      expect(await euroCoin.paused()).to.be.false;
    });

    it("Should not allow non-owner to pause", async function () {
      await expect(
        euroCoin.connect(addr1).pause()
      ).to.be.revertedWithCustomError(euroCoin, "OwnableUnauthorizedAccount");
    });

    it("Should not allow non-owner to unpause", async function () {
      await euroCoin.pause();
      await expect(
        euroCoin.connect(addr1).unpause()
      ).to.be.revertedWithCustomError(euroCoin, "OwnableUnauthorizedAccount");
    });

    it("Should emit ContractPaused and ContractUnpaused events", async function () {
      await expect(euroCoin.pause())
        .to.emit(euroCoin, "ContractPaused")
        .withArgs(owner.address);

      await expect(euroCoin.unpause())
        .to.emit(euroCoin, "ContractUnpaused")
        .withArgs(owner.address);
    });

    it("Should prevent transfers when paused", async function () {
      await euroCoin.pause();
      await expect(
        euroCoin.transfer(addr1.address, 100)
      ).to.be.revertedWithCustomError(euroCoin, "EnforcedPause");
    });

    it("Should allow transfers when unpaused", async function () {
      await euroCoin.pause();
      await euroCoin.unpause();
      
      await expect(euroCoin.transfer(addr1.address, 100))
        .to.not.be.reverted;
    });
  });

  describe("Edge Cases", function () {
    it("Should handle zero value transfers", async function () {
      await expect(euroCoin.transfer(addr1.address, 0))
        .to.emit(euroCoin, "Transfer")
        .withArgs(owner.address, addr1.address, 0);
    });

    it("Should handle transfers to zero address", async function () {
      await expect(
        euroCoin.transfer(ethers.ZeroAddress, 100)
      ).to.be.revertedWithCustomError(euroCoin, "ERC20InvalidReceiver");
    });

    it("Should handle transfers from zero address", async function () {
      await expect(
        euroCoin.connect(addr1).transferFrom(ethers.ZeroAddress, addr2.address, 100)
      ).to.be.revertedWithCustomError(euroCoin, "ERC20InsufficientAllowance");
    });

    it("Should handle maximum supply correctly", async function () {
      const maxUint256 = 2n ** 256n - 1n;
      await expect(
        euroCoin.mint(addr1.address, maxUint256)
      ).to.be.reverted; // Should revert due to overflow
    });
  });

  describe("Gas Optimization", function () {
    it("Should have reasonable gas costs for transfers", async function () {
      const tx = await euroCoin.transfer(addr1.address, ethers.parseUnits("1", 18));
      const receipt = await tx.wait();
      
      // Typical ERC-20 transfer should be around 50k-70k gas
      expect(receipt.gasUsed).to.be.lessThan(70000);
    });

    it("Should have reasonable gas costs for minting", async function () {
      const tx = await euroCoin.mint(addr1.address, ethers.parseUnits("1000", 18));
      const receipt = await tx.wait();
      
      // Minting should be reasonable
      expect(receipt.gasUsed).to.be.lessThan(100000);
    });
  });
});
