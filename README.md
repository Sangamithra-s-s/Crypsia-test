# Crypsia — Full MVP (Enhanced)

This repository contains an enhanced MVP for Crypsia: blockchain-based supply chain transparency.

**What's included**
- `contract/` — Solidity contracts: `CrypsiaRegistry.sol` and optional `CrypsiaEscrow.sol`. Hardhat setup, tests, deploy scripts.
- `backend/` — Express server with:
  - Razorpay integration (order creation & webhook verification)
  - web3.storage IPFS file upload helper
  - Ethers.js contract interaction
  - SQLite via Prisma for simplicity (local demo)
- `frontend/` — React + Vite + Tailwind UI:
  - Role-based pages: Farmer, Distributor, Regulator, Consumer
  - Add Product, Marketplace, Cart, Checkout (Razorpay), QR generation & scanner
- `docker-compose.yml` — optional setup for backend + frontend (local dev).
- Example env files and step-by-step run instructions.

**Important**
- You must create accounts and API keys for:
  - Razorpay (Sandbox) — for payments and webhook testing.
  - web3.storage — for IPFS pinning.
- This MVP holds fiat off-chain (Razorpay). The contract stores immutable provenance and payment proof hashes.
- Secrets must never be committed to git. Use `.env`.

See below for exact run instructions after building.

