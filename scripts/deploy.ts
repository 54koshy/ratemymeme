const hre = require("hardhat");
const { ethers } = hre;

async function main() {
  console.log("Deploying RateMyMeme contract...");

  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  // Deploy the contract
  const RateMyMeme = await ethers.getContractFactory("RateMyMeme");
  const rateMyMeme = await RateMyMeme.deploy();

  await rateMyMeme.waitForDeployment();

  const address = await rateMyMeme.getAddress();
  console.log("RateMyMeme deployed to:", address);
  console.log("\n=== Deployment Info ===");
  console.log("Contract Address:", address);
  console.log("Network:", (await ethers.provider.getNetwork()).name);
  console.log("Chain ID:", (await ethers.provider.getNetwork()).chainId);
  console.log("\nAdd this to your .env file:");
  console.log(`VITE_CONTRACT_ADDRESS=${address}`);
  console.log("\nFor Vercel, add this environment variable:");
  console.log(`VITE_CONTRACT_ADDRESS=${address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

