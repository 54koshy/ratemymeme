require("@nomicfoundation/hardhat-toolbox");

const PRIVATE_KEY = process.env.PRIVATE_KEY || "";

if (!PRIVATE_KEY) {
  throw new Error("Please set PRIVATE_KEY environment variable");
}

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    // FHEVM testnet - adjust based on Zama network requirements
    fhevm: {
      url: process.env.FHEVM_RPC_URL || "https://testnet.fhevm.xyz",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 1337, // Adjust based on actual FHEVM chain ID
      gasPrice: 20000000000, // 20 gwei
    },
    // For testing on local hardhat network
    hardhat: {
      chainId: 1337,
      allowUnlimitedContractSize: true,
    },
    // Sepolia testnet
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "https://sepolia.drpc.org",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 11155111,
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
};
