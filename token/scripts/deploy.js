const { ethers } = require('hardhat');

async function main() {
  const names = ['LIQUIDITY_WALLET', 'COMMUNITY_WALLET', 'CONTENT_WALLET', 'TEAM_WALLET'];
  const wallets = names.map(n => {
    if (!ethers.isAddress(process.env[n])) throw new Error(`${n} belum diisi dengan alamat yang valid`);
    return ethers.getAddress(process.env[n]);
  });
  if (new Set(wallets).size !== wallets.length) throw new Error('Keempat alamat wallet harus berbeda');
  const [liquidity, community, content, team] = wallets;

  const { timestamp } = await ethers.provider.getBlock('latest');
  const vesting = await ethers.deployContract('TeamVesting', [team, timestamp]);
  await vesting.waitForDeployment();
  const token = await ethers.deployContract('MersQuantum', [liquidity, community, content, vesting.target]);
  await token.waitForDeployment();
  console.log('TeamVesting:', vesting.target);
  console.log('MERSQ:', token.target);
}

main().catch(e => { console.error(e.message); process.exitCode = 1; });
