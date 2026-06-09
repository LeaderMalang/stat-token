# STAT Token Deployment Pipeline

An automated Node.js deployment pipeline for the **STAT Token** on Solana. The script mints the full token supply, initializes on-chain metadata via Metaplex, and creates all 7 vesting schedules on-chain via the Streamflow protocol — in a single command.

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A funded Solana wallet (see [Funding](#funding) below)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Your Solana wallet private key as a JSON array
PRIVATE_KEY=[123,45,67,...]

# RPC endpoint
RPC_URL=https://api.devnet.solana.com

# Target cluster for Streamflow vesting (devnet | mainnet-beta)
CLUSTER=devnet

# URL to your token metadata.json hosted on IPFS/Arweave
METADATA_URI=https://your-ipfs-or-arweave-url/metadata.json
```

### 3. Run deployment

```bash
npm run deploy
```

---

## 📦 What the Script Does

The pipeline runs 3 sequential steps automatically:

| Step | Description |
|------|-------------|
| **1. Mint** | Creates a standard SPL Token mint with Freeze Authority retained |
| **2. Metadata** | Initializes on-chain Metaplex metadata (name, symbol, logo URI) |
| **3. Vesting** | Creates 7 Streamflow vesting streams, one per allocation category |

---

## 🪙 Tokenomics

**Total Supply:** `777,777,777 STAT`  
**Decimals:** `6`

| Category | Allocation | % |
|---|---|---|
| Community Rewards | 311,111,111 | 40% |
| Team Vesting | 155,555,556 | 20% |
| Strategic Partners | 116,666,666 | 15% |
| Liquidity Pool | 77,777,778 | 10% |
| Development Fund | 77,777,778 | 10% |
| Airdrop Reserve | 23,333,333 | 3% |
| DAO Treasury | 15,555,555 | 2% |

> **Note:** Streamflow charges a 0.5% protocol fee on each stream. The script automatically accounts for this so the total deposited across all streams equals exactly `777,777,777 STAT`.

---

## 💰 Funding

### Devnet
Airdrop free SOL to your wallet:
```bash
solana airdrop 5 <YOUR_WALLET_ADDRESS> --url devnet
```

### Mainnet
Fund your wallet with at least **0.5–0.7 SOL** to cover:
- Account rent for 7 Streamflow stream contracts
- Mint creation & metadata transaction fees
- Token transfer fees

---

## 🌐 Devnet Deployment (Latest)

| Item | Value |
|---|---|
| **Mint Address** | `ApLFXwX3k6BBBdYFw8jbM4aBajxzyrMfodckp9qdwSat` |
| **Deployer** | `GkYoTMJKKqzbaebzVkDS4KvNvbgFt5suFpAqx6LbMcSR` |
| **Explorer** | [View on Solscan](https://solscan.io/token/ApLFXwX3k6BBBdYFw8jbM4aBajxzyrMfodckp9qdwSat?cluster=devnet) |

### Vesting Contracts

| Category | Stream ID | Link |
|---|---|---|
| Community Rewards | `AeBw4sw...` | [View](https://app.streamflow.finance/contract/solana/devnet/AeBw4sw6WSHXrzCRNwYEpxva7NYvv8RfcUNjjKtA4p7a) |
| Team Vesting | `3wJ59sB...` | [View](https://app.streamflow.finance/contract/solana/devnet/3wJ59sBA93rvAbRwsevxqqocR5xAYL9KvfZBEdhPzvLR) |
| Strategic Partners | `BLuSKdp...` | [View](https://app.streamflow.finance/contract/solana/devnet/BLuSKdpSVs8HpdoE4sWPg5enjN8eRhARdeNoesRPgMMG) |
| Liquidity Pool | `5afDZND...` | [View](https://app.streamflow.finance/contract/solana/devnet/5afDZND2oxpmYK6eBCW8UhSfNjJuBdrpgrS8XKWaxPuB) |
| Development Fund | `CDoNM4A...` | [View](https://app.streamflow.finance/contract/solana/devnet/CDoNM4AKFTP4qVNYD9d6uCZVoUc6BzjBNvSN2478HZGo) |
| Airdrop Reserve | `yxTWiUo...` | [View](https://app.streamflow.finance/contract/solana/devnet/yxTWiUoBmDiZufjTzXyKuvMSDPraYFNBFxbRAWxZ1Jo) |
| DAO Treasury | `DVHWsoh...` | [View](https://app.streamflow.finance/contract/solana/devnet/DVHWsoh5tqoL2HKKh1imDj3Cd9gU1vryQhht1YocHLjz) |

---

## 🔧 Mainnet Migration

1. Update `.env`:
   ```env
   RPC_URL=https://api.mainnet-beta.solana.com
   CLUSTER=mainnet-beta
   PRIVATE_KEY=[...production wallet key...]
   METADATA_URI=https://your-permanent-arweave-or-ipfs-url/metadata.json
   ```
2. Replace the test wallet recipients in `scripts/deploy-stat-token.js` with the actual production recipient public keys for each allocation.
3. Ensure your deployer wallet has at least **0.5–0.7 SOL**.
4. Run:
   ```bash
   npm run deploy
   ```

> ⚠️ **Important:** The current metadata uses a placeholder logo. Upload the final logo to Arweave or IPFS and update `METADATA_URI` before Mainnet deployment.

---

## 🗂 Project Structure

```
stat-token-deployment/
├── scripts/
│   └── deploy-stat-token.js   # Main deployment pipeline
├── metadata.json              # Token metadata (name, symbol, image URI)
├── .env                       # Environment config (git-ignored)
├── .env.example               # Environment config template
├── package.json
└── README.md
```

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| `@solana/web3.js` | Solana RPC & transaction building |
| `@solana/spl-token` | SPL Token mint creation |
| `@metaplex-foundation/mpl-token-metadata` | On-chain token metadata |
| `@streamflow/stream` | Vesting contract creation |
| `dotenv` | Environment variable management |
