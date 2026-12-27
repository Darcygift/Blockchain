# Blockchain-Based Academic Certificate Verification

This beginner-friendly project shows how a school could record and verify academic certificates on a blockchain.

It is only a learning exercise. It uses fictional students, no real money and no real wallets.

## What it does

1. A school administrator registers a certificate.
2. The contract stores the certificate ID and a hash of the document.
3. A verifier submits the certificate ID and document hash.
4. The contract answers `true` when the hash matches and `false` when it does not.

## Project files

- `contracts/CertificateVerification.sol` - the smart contract
- `TECHNICAL_REPORT.md` - the written project report
- `app/actions/home-page.tsx` - the project website
- `README.md` - beginner setup instructions

## Run the website

```bash
npm install
npm run dev
```

Open <http://localhost:44100/>.

## Test the smart contract in Remix

1. Open <https://remix.ethereum.org/>.
2. Create a file named `CertificateVerification.sol`.
3. Copy the contract from `contracts/CertificateVerification.sol` into the new file.
4. Select Solidity `0.8.20` or newer in the compiler.
5. Click **Compile**.
6. Open **Deploy & Run Transactions**.
7. Choose **Remix VM**.
8. Click **Deploy**.

Use these fictional test values:

- Certificate ID: `CERT-2026-0001`
- Document text: `CERT-2026-0001`
- Student reference: `Student-Alpha`
- SHA-256 hash: calculate from `CERT-2026-0001`

### Test cases

| Test | What to try | Expected result |
| --- | --- | --- |
| Registration | Register a new ID, hash and fictional student | Success and a registration event |
| Valid verification | Use the exact registered ID and hash | `true` |
| Modified verification | Change one character of the hash | `false` |
| Duplicate registration | Register the same certificate ID again | Transaction rejected |
| Unknown certificate | Verify an ID that was never registered | `false` |

## How to create the SHA-256 hash

```bash
python3 - <<'PY'
import hashlib

value = b"CERT-2026-0001"
print("0x" + hashlib.sha256(value).hexdigest())
PY
```

Keep the same document text and hash method for registration and verification.

## Safety

- Never use real cryptocurrency.
- Never enter a wallet seed phrase or private key.
- Use fictional student names and references.
- Do not upload real personal records.
- Remix VM test accounts and fake ETH are only for practice.
