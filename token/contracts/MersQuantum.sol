// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Permit} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";
import {ERC20Votes} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";
import {Nonces} from "@openzeppelin/contracts/utils/Nonces.sol";

/// @title MERS Quantum (MERSQ)
/// @notice Token komunitas dengan suplai tetap dan hak suara.
/// @dev Tanpa pemilik, mint, pajak transaksi, jeda, atau daftar hitam.
contract MersQuantum is ERC20, ERC20Permit, ERC20Votes {
    uint256 public constant TOTAL_SUPPLY = 1_000_000_000 ether;

    constructor(address liquidity, address community, address content, address teamVesting)
        ERC20("MERS Quantum", "MERSQ")
        ERC20Permit("MERS Quantum")
    {
        _mint(liquidity, (TOTAL_SUPPLY * 50) / 100);
        _mint(community, (TOTAL_SUPPLY * 30) / 100);
        _mint(content, (TOTAL_SUPPLY * 10) / 100);
        _mint(teamVesting, (TOTAL_SUPPLY * 10) / 100);
    }

    function _update(address from, address to, uint256 value) internal override(ERC20, ERC20Votes) {
        super._update(from, to, value);
    }

    function nonces(address owner) public view override(ERC20Permit, Nonces) returns (uint256) {
        return super.nonces(owner);
    }
}
