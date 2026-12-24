// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {VestingWallet} from "@openzeppelin/contracts/finance/VestingWallet.sol";
import {VestingWalletCliff} from "@openzeppelin/contracts/finance/VestingWalletCliff.sol";

/// @notice Mengunci token tim. Nol selama 12 bulan, sepertiga terbuka di bulan ke-12,
///         sisanya terbuka bertahap sampai bulan ke-36.
contract TeamVesting is VestingWalletCliff {
    constructor(address team, uint64 startTime)
        VestingWallet(team, startTime, 1080 days)
        VestingWalletCliff(360 days)
    {}
}
