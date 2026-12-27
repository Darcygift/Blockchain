// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateVerification {
    struct Certificate {
        bytes32 documentHash;
        string studentReference;
        address registrar;
        bool exists;
    }

    address public immutable admin;

    mapping(bytes32 => Certificate) private certificates;

    event CertificateRegistered(
        bytes32 indexed certificateId,
        bytes32 documentHash,
        string studentReference
    );

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only the school administrator can register certificates");
        _;
    }

    function registerCertificate(
        bytes32 certificateId,
        bytes32 documentHash,
        string calldata studentReference
    ) external onlyAdmin {
        require(certificateId != bytes32(0), "Certificate id cannot be empty");
        require(documentHash != bytes32(0), "Document hash cannot be empty");
        require(bytes(studentReference).length != 0, "Student reference cannot be empty");
        require(!certificates[certificateId].exists, "Certificate id already registered");

        certificates[certificateId] = Certificate({
            documentHash: documentHash,
            studentReference: studentReference,
            registrar: msg.sender,
            exists: true
        });

        emit CertificateRegistered(certificateId, documentHash, studentReference);
    }

    function verifyCertificate(bytes32 certificateId, bytes32 submittedHash)
        external
        view
        returns (bool)
    {
        Certificate storage certificate = certificates[certificateId];

        if (!certificate.exists) {
            return false;
        }

        return certificate.documentHash == submittedHash;
    }

    function getCertificate(bytes32 certificateId)
        external
        view
        returns (
            bytes32 documentHash,
            string memory studentReference,
            address registrar,
            bool exists
        )
    {
        Certificate storage certificate = certificates[certificateId];
        return (
            certificate.documentHash,
            certificate.studentReference,
            certificate.registrar,
            certificate.exists
        );
    }
}
