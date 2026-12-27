# Blockchain-Based Academic Certificate Verification

This project contains a Remix presentation page and a Solidity smart contract that registers and verifies academic certificates.

## Contract

The contract source is at `contracts/CertificateVerification.sol`.

- The deployer is the school administrator.
- `registerCertificate` stores a certificate ID, SHA-256 document hash, fictional student reference and registrar.
- `verifyCertificate` compares a submitted hash with the stored hash.
- Duplicate IDs and empty values are rejected.
- `CertificateRegistered` emits the registration event.

No cryptocurrency, wallet, payment or paid service is used.

## Remix VM testing

1. Open <https://remix.ethereum.org/>.
2. Create `CertificateVerification.sol` in the Remix File Explorer.
3. Select Solidity 0.8.20 or newer and compile the contract.
4. Deploy it in the Remix VM.
5. Use fictional values:
   - Certificate ID: `bytes32` value for `CERT-2026-0001`
   - Document hash: SHA-256 hash of `CERT-2026-0001`
   - Student reference: `Student-Alpha`

| Test | Expected | Remix evidence |
| --- | --- | --- |
| Registration | Record stored and event emitted | Screenshot 4 |
| Valid verification | `true` | Screenshot 5 |
| Modified verification | `false` | Screenshot 6 |
| Duplicate registration | Transaction reverted | Screenshot 7 |
| Unknown certificate ID | `false` | Screenshot 8 |

## Hash method

Generate the SHA-256 value with a browser SHA-256 generator or Python:

```bash
python3 - <<'PY'
import hashlib

value = b"CERT-2026-0001"
print("0x" + hashlib.sha256(value).hexdigest())
PY
```

Use the same hash method for registration and verification.
