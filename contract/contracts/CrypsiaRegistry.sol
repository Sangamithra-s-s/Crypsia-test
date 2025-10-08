// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract CrypsiaRegistry is AccessControl {
    bytes32 public constant FARMER_ROLE = keccak256("FARMER_ROLE");
    bytes32 public constant DISTRIBUTOR_ROLE = keccak256("DISTRIBUTOR_ROLE");
    bytes32 public constant REGULATOR_ROLE = keccak256("REGULATOR_ROLE");
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");

    enum State { Registered, Purchased, Verified, Rejected, Delivered, Disputed }

    struct Batch {
        bytes32 batchId;
        address farmer;
        string productName;
        string ipfsMeta;
        uint256 quantity;
        uint256 price;
        State state;
        address distributor;
        string paymentProofHash;
        uint256 createdAt;
        uint256 verifiedAt;
        address regulator;
    }

    mapping(bytes32 => Batch) public batches;

    event BatchRegistered(bytes32 batchId, address indexed farmer);
    event BatchPurchased(bytes32 batchId, address indexed distributor, string paymentProofHash);
    event BatchVerified(bytes32 batchId, address indexed regulator);
    event BatchRejected(bytes32 batchId, address indexed regulator, string reason);
    event BatchDelivered(bytes32 batchId, address indexed distributor);

    constructor(address admin) {
        _setupRole(DEFAULT_ADMIN_ROLE, admin);
        _setupRole(ADMIN_ROLE, admin);
    }

    function registerBatch(
        bytes32 batchId,
        string memory productName,
        string memory ipfsMeta,
        uint256 quantity,
        uint256 price
    ) external onlyRole(FARMER_ROLE) {
        require(batches[batchId].createdAt == 0, "batch exists");
        batches[batchId] = Batch({
            batchId: batchId,
            farmer: msg.sender,
            productName: productName,
            ipfsMeta: ipfsMeta,
            quantity: quantity,
            price: price,
            state: State.Registered,
            distributor: address(0),
            paymentProofHash: "",
            createdAt: block.timestamp,
            verifiedAt: 0,
            regulator: address(0)
        });
        emit BatchRegistered(batchId, msg.sender);
    }

    function recordPurchase(bytes32 batchId, string memory paymentProofHash) external onlyRole(DISTRIBUTOR_ROLE) {
        Batch storage b = batches[batchId];
        require(b.createdAt != 0, "no such batch");
        require(b.state == State.Registered, "not available");
        b.distributor = msg.sender;
        b.paymentProofHash = paymentProofHash;
        b.state = State.Purchased;
        emit BatchPurchased(batchId, msg.sender, paymentProofHash);
    }

    function verifyBatch(bytes32 batchId) external onlyRole(REGULATOR_ROLE) {
        Batch storage b = batches[batchId];
        require(b.createdAt != 0, "no such batch");
        require(b.state == State.Purchased, "not in purchased state");
        b.state = State.Verified;
        b.verifiedAt = block.timestamp;
        b.regulator = msg.sender;
        emit BatchVerified(batchId, msg.sender);
    }

    function rejectBatch(bytes32 batchId, string memory reason) external onlyRole(REGULATOR_ROLE) {
        Batch storage b = batches[batchId];
        require(b.createdAt != 0, "no such batch");
        require(b.state == State.Purchased || b.state == State.Registered, "cannot reject");
        b.state = State.Rejected;
        b.regulator = msg.sender;
        emit BatchRejected(batchId, msg.sender, reason);
    }

    function markDelivered(bytes32 batchId) external onlyRole(DISTRIBUTOR_ROLE) {
        Batch storage b = batches[batchId];
        require(b.createdAt != 0, "no such batch");
        require(b.distributor == msg.sender, "not purchaser");
        require(b.state == State.Verified, "must be verified first");
        b.state = State.Delivered;
        emit BatchDelivered(batchId, msg.sender);
    }

    function grantUserRole(bytes32 role, address account) external onlyRole(ADMIN_ROLE) {
        _grantRole(role, account);
    }

    function revokeUserRole(bytes32 role, address account) external onlyRole(ADMIN_ROLE) {
        _revokeRole(role, account);
    }

    function getBatch(bytes32 batchId) external view returns (
        bytes32,
        address,
        string memory,
        string memory,
        uint256,
        uint256,
        State,
        address,
        string memory,
        uint256,
        uint256,
        address
    ) {
        Batch storage b = batches[batchId];
        return (
            b.batchId,
            b.farmer,
            b.productName,
            b.ipfsMeta,
            b.quantity,
            b.price,
            b.state,
            b.distributor,
            b.paymentProofHash,
            b.createdAt,
            b.verifiedAt,
            b.regulator
        );
    }
}
