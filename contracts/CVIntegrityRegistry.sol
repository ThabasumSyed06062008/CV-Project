// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title CVIntegrityRegistry
 * @dev Stores SHA‑256 hashes of assets (datasets, models, inference outputs) together with metadata.
 *      Only the hash and minimal metadata are stored on‑chain; the actual files remain off‑chain.
 */
contract CVIntegrityRegistry {
    struct Asset {
        bytes32 id;          // Unique asset identifier (e.g., UUID)
        bytes32 hash;        // SHA‑256 hash of the asset
        string assetType;    // e.g., "dataset", "model", "inference"
        address contributor; // Ethereum address of the contributor
        uint256 timestamp;   // Unix epoch seconds when registered
    }

    // Mapping from assetId => Asset details
    mapping(bytes32 => Asset) private assets;

    // Events for auditability
    event AssetRegistered(
        bytes32 indexed id,
        bytes32 hash,
        string assetType,
        address indexed contributor,
        uint256 timestamp,
        uint256 blockNumber,
        bytes32 txHash
    );

    event AssetVerified(
        bytes32 indexed id,
        bool verified,
        uint256 timestamp,
        bytes32 txHash
    );

    /**
     * @dev Register a new asset on the blockchain.
     * @param id Unique identifier for the asset (bytes32 representation of a UUID).
     * @param hash SHA‑256 hash of the asset (bytes32).
     * @param assetType Human‑readable type string.
     * @param contributor Address of the contributor.
     */
    function registerAsset(
        bytes32 id,
        bytes32 hash,
        string calldata assetType,
        address contributor
    ) external returns (uint256) {
        require(assets[id].timestamp == 0, "Asset already registered");
        uint256 blockNum = block.number;
        assets[id] = Asset({
            id: id,
            hash: hash,
            assetType: assetType,
            contributor: contributor,
            timestamp: block.timestamp
        });
        emit AssetRegistered(id, hash, assetType, contributor, block.timestamp, blockNum, bytes32(blockhash(block.number - 1)));
        return blockNum;
    }

    /**
     * @dev Verify that a given hash matches the stored hash for an asset.
     * @param id Asset identifier.
     * @param hash SHA‑256 hash to compare.
     * @return true if hashes match, false otherwise.
     */
    function verifyAsset(bytes32 id, bytes32 hash) external view returns (bool) {
        Asset memory a = assets[id];
        require(a.timestamp != 0, "Asset not found");
        return a.hash == hash;
    }
}
