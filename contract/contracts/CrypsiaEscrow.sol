// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

contract CrypsiaEscrow is AccessControl {
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");

    struct Escrow {
        address payer;
        address payee;
        address token;
        uint256 amount;
        bool released;
    }

    mapping(bytes32 => Escrow) public escrows;

    event EscrowCreated(bytes32 id, address payer, address payee, address token, uint256 amount);
    event EscrowReleased(bytes32 id);

    constructor(address admin) {
        _setupRole(DEFAULT_ADMIN_ROLE, admin);
        _setupRole(ADMIN_ROLE, admin);
    }

    function createEscrow(bytes32 id, address payee, address token, uint256 amount) external {
        require(escrows[id].payer == address(0), "exists");
        // transfer tokens from payer to this contract
        IERC20(token).transferFrom(msg.sender, address(this), amount);
        escrows[id] = Escrow({ payer: msg.sender, payee: payee, token: token, amount: amount, released: false });
        emit EscrowCreated(id, msg.sender, payee, token, amount);
    }

    function release(bytes32 id) external onlyRole(ADMIN_ROLE) {
        Escrow storage e = escrows[id];
        require(e.payer != address(0), "no escrow");
        require(!e.released, "already released");
        e.released = true;
        IERC20(e.token).transfer(e.payee, e.amount);
        emit EscrowReleased(id);
    }
}
