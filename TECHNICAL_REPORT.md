# Technical Report: Blockchain-Based Academic Certificate Verification

## 1. Project Brief and Goals

The project implements a small Solidity smart contract for a blockchain-based academic certificate verification system. A school administrator registers a certificate ID together with a SHA-256 hash and a fictional student reference. Anyone can verify whether a submitted hash matches the registered document hash.

The system is designed for the Remix VM and uses no real currency or financial functionality.

## 2. Contract Design

The contract stores records in a private mapping keyed by `bytes32` certificate ID:

- `documentHash`: the SHA-256 hash of the certificate document.
- `studentReference`: a fictional student name or reference.
- `registrar`: the address that registered the record.
- `exists`: whether the record has been initialized.

The deployer becomes the immutable `admin`. The `onlyAdmin` modifier rejects registration attempts from other addresses.

The `registerCertificate` function validates the certificate ID, document hash and student reference before storing the record. It rejects duplicate IDs with a revert. A successful registration emits `CertificateRegistered`.

The `verifyCertificate` function compares the submitted hash with the stored hash. Unknown IDs return `false`, as do modified hashes.

## 3. Test Plan

| Test | Input used | Expected result |
| --- | --- | --- |
| Registration | `CERT-2026-0001`, its SHA-256 hash and `Student-Alpha` | Record stored; event emitted |
| Valid verification | Same ID and registered hash | `true` |
| Modified verification | Same ID and changed hash | `false` |
| Duplicate registration | Same certificate ID again | Transaction reverted |
| Unknown certificate ID | Unregistered ID | `false` |

## 4. Safety and Ethics

The contract is for a fictional educational exercise. It does not collect real student personal data. It uses no real cryptocurrency, wallet, or paid service. The Remix VM fake accounts and fake ETH only are used for testing.

The current contract is an educational on-chain record, not a complete production identity or document-management system. Production use would require legal review, privacy controls, careful key management and access auditing.
