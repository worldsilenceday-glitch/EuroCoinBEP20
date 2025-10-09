// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

contract EuroCoin is ERC20, Ownable, Pausable, ERC20Burnable {
    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);
    event ContractPaused(address indexed by);
    event ContractUnpaused(address indexed by);

    constructor(address initialOwner)
        ERC20("EuroCoin", "EURC")
        Ownable(initialOwner)
    {
        uint256 initialSupply = 1_000_000_000 * 10 ** decimals();
        _mint(initialOwner, initialSupply);
        emit TokensMinted(initialOwner, initialSupply);
    }

    function mint(address to, uint256 amount) public onlyOwner whenNotPaused {
        _mint(to, amount);
        emit TokensMinted(to, amount);
    }

    function burn(uint256 amount) public override whenNotPaused {
        _burn(_msgSender(), amount);
        emit TokensBurned(_msgSender(), amount);
    }

    function pause() public onlyOwner {
        _pause();
        emit ContractPaused(_msgSender());
    }

    function unpause() public onlyOwner {
        _unpause();
        emit ContractUnpaused(_msgSender());
    }

    function _update(address from, address to, uint256 value) internal override whenNotPaused {
        super._update(from, to, value);
    }
}
