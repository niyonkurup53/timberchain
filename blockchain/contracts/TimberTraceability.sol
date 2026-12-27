// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title TimberTraceability
/// @notice Stores tamper-evident references to timber batches and supply-chain events.
/// @dev Do not store personal data or confidential permit documents on-chain.
contract TimberTraceability {
    address public immutable owner;

    struct Batch {
        bytes32 recordHash;
        uint64 registeredAt;
        bool exists;
    }

    struct SupplyEvent {
        bytes32 eventHash;
        uint64 recordedAt;
        address recordedBy;
    }

    mapping(bytes32 => Batch) private batches;
    mapping(bytes32 => SupplyEvent[]) private batchEvents;

    event BatchRegistered(bytes32 indexed batchId, bytes32 recordHash, address indexed registeredBy, uint64 timestamp);
    event SupplyEventRecorded(bytes32 indexed batchId, bytes32 eventHash, address indexed recordedBy, uint64 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only contract owner");
        _;
    }

    constructor() { owner = msg.sender; }

    function registerBatch(string calldata batchCode, bytes32 recordHash) external onlyOwner {
        require(bytes(batchCode).length > 0, "Batch code required");
        require(recordHash != bytes32(0), "Record hash required");
        bytes32 id = keccak256(bytes(batchCode));
        require(!batches[id].exists, "Batch already registered");
        batches[id] = Batch(recordHash, uint64(block.timestamp), true);
        emit BatchRegistered(id, recordHash, msg.sender, uint64(block.timestamp));
    }

    function recordSupplyEvent(string calldata batchCode, bytes32 eventHash) external onlyOwner {
        bytes32 id = keccak256(bytes(batchCode));
        require(batches[id].exists, "Unknown batch");
        require(eventHash != bytes32(0), "Event hash required");
        batchEvents[id].push(SupplyEvent(eventHash, uint64(block.timestamp), msg.sender));
        emit SupplyEventRecorded(id, eventHash, msg.sender, uint64(block.timestamp));
    }

    function getBatch(string calldata batchCode) external view returns (bytes32 recordHash, uint64 registeredAt, bool exists) {
        Batch memory b = batches[keccak256(bytes(batchCode))];
        return (b.recordHash, b.registeredAt, b.exists);
    }

    function getEventCount(string calldata batchCode) external view returns (uint256) {
        return batchEvents[keccak256(bytes(batchCode))].length;
    }

    function getSupplyEvent(string calldata batchCode, uint256 index) external view returns (bytes32 eventHash, uint64 recordedAt, address recordedBy) {
        SupplyEvent memory e = batchEvents[keccak256(bytes(batchCode))][index];
        return (e.eventHash, e.recordedAt, e.recordedBy);
    }
}
