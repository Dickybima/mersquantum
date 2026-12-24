const assert = require('node:assert/strict');
const { ethers, network } = require('hardhat');

const M = 10n ** 24n; // satu juta token
const DAY = 86400;

describe('MERS Quantum', () => {
  let token, vesting, start, liquidity, community, content, team, other;
  const at = async t => { await network.provider.send('evm_setNextBlockTimestamp', [t]); await network.provider.send('evm_mine'); };

  beforeEach(async () => {
    [, liquidity, community, content, team, other] = await ethers.getSigners();
    start = (await ethers.provider.getBlock('latest')).timestamp;
    vesting = await ethers.deployContract('TeamVesting', [team.address, start]);
    token = await ethers.deployContract('MersQuantum', [liquidity.address, community.address, content.address, vesting.target]);
  });

  it('membagi seluruh suplai sesuai rancangan', async () => {
    assert.equal(await token.totalSupply(), 1000n * M);
    for (const [who, n] of [[liquidity, 500n], [community, 300n], [content, 100n]])
      assert.equal(await token.balanceOf(who.address), n * M);
    assert.equal(await token.balanceOf(vesting.target), 100n * M);
  });

  it('tidak punya fungsi istimewa', () => {
    const names = token.interface.fragments.filter(f => f.type === 'function').map(f => f.name);
    for (const bad of ['mint', 'owner', 'pause', 'blacklist', 'setFee', 'transferOwnership']) assert.ok(!names.includes(bad), bad);
  });

  it('transfer tidak dipotong pajak', async () => {
    await token.connect(community).transfer(other.address, 5n * M);
    assert.equal(await token.balanceOf(other.address), 5n * M);
    assert.equal(await token.totalSupply(), 1000n * M);
  });

  it('token tim terkunci 12 bulan lalu terbuka bertahap', async () => {
    const free = () => vesting['releasable(address)'](token.target);
    await at(start + 359 * DAY);
    assert.equal(await free(), 0n);
    await at(start + 360 * DAY);
    assert.equal(await free(), 100n * M / 3n);
    await at(start + 1080 * DAY);
    await vesting['release(address)'](token.target);
    assert.equal(await token.balanceOf(team.address), 100n * M);
  });

  it('hak suara aktif setelah delegasi', async () => {
    assert.equal(await token.getVotes(community.address), 0n);
    await token.connect(community).delegate(community.address);
    assert.equal(await token.getVotes(community.address), 300n * M);
    await token.connect(community).transfer(other.address, 100n * M);
    assert.equal(await token.getVotes(community.address), 200n * M);
  });
});
