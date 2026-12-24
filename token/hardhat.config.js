const path = require('path');
const { subtask } = require('hardhat/config');
const { TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD } = require('hardhat/builtin-tasks/task-names');
require('@nomicfoundation/hardhat-ethers');

// Memakai compiler dari npm, sehingga versinya terkunci di package-lock.json.
subtask(TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD, async () => ({
  compilerPath: path.join(__dirname, 'node_modules/solc/soljson.js'),
  isSolcJs: true,
  version: '0.8.28',
  longVersion: require('solc').version().replace('.Emscripten.clang', ''),
}));

const { SEPOLIA_RPC_URL, DEPLOYER_PRIVATE_KEY } = process.env;

module.exports = {
  solidity: { version: '0.8.28', settings: { optimizer: { enabled: true, runs: 200 }, evmVersion: 'cancun' } },
  // Hanya jaringan uji. Mainnet sengaja belum disediakan sampai kontrak diaudit.
  networks: SEPOLIA_RPC_URL && DEPLOYER_PRIVATE_KEY
    ? { sepolia: { url: SEPOLIA_RPC_URL, accounts: [DEPLOYER_PRIVATE_KEY], chainId: 11155111 } }
    : {},
};
