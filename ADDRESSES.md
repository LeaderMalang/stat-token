# STAT Token — Address Reference

All on-chain addresses for the STAT token ecosystem, across devnet and mainnet.

---

## Mainnet (Solana Mainnet Beta)

### Token

| Role | Address |
|---|---|
| **Token Mint** | `CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB` |
| **Owner Wallet** (mint + freeze authority) | `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| Deployer Wallet (no ongoing role) | `9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg` |

Verify: https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB

---

### Vesting Stream Contracts (Streamflow Finance)

All 7 contracts are live and immutable on Solana mainnet.

| Allocation | STAT Amount | Cliff | Duration | Auto-Withdraw | Stream Contract |
|---|---|---|---|---|---|
| Community Rewards | 309,563,294 | 3 months | 24 months | Yes | `DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS` |
| Team Vesting | 154,781,647 | 12 months | 36 months | Yes | `GBm77K7QSbALTdq1gJDMwk3wDcKyox46SNhPAnyEWkvB` |
| Strategic Partners | 116,086,234 | 6 months | 18 months | Yes | `G1TMcSqvKJ2EjUrQLou7RiqDDA18k8ycw1tv2VFyFHR5` |
| Liquidity Pool | 77,390,823 | None | Immediate | Yes | `9oeVBR5kSHn2Ldpx2QNNz4tSuGHckSbiGaAy2yk4HNPz` |
| Development Fund | 77,390,823 | None | 12 months | Yes | `An9KNJscS6w1QE1eDenqpEVahbbMTX4ThCZVJZ2RAgpH` |
| Airdrop Reserve | 23,217,246 | None | Immediate | **No — manual claim** | `GrKwNfP1hNqnuhNRXLTehYftbULzpArp9DUpVkGKBTn8` |
| DAO Treasury | 15,478,164 | None | 48 months | **No — manual claim** | `7CWGDNs2jjVgnqHHinrEBs5YCro2W6GCi7pefJN4aDYy` |

**Streamflow direct links:**

| Allocation | Link |
|---|---|
| Community Rewards | https://app.streamflow.finance/contract/solana/mainnet/DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS |
| Team Vesting | https://app.streamflow.finance/contract/solana/mainnet/GBm77K7QSbALTdq1gJDMwk3wDcKyox46SNhPAnyEWkvB |
| Strategic Partners | https://app.streamflow.finance/contract/solana/mainnet/G1TMcSqvKJ2EjUrQLou7RiqDDA18k8ycw1tv2VFyFHR5 |
| Liquidity Pool | https://app.streamflow.finance/contract/solana/mainnet/9oeVBR5kSHn2Ldpx2QNNz4tSuGHckSbiGaAy2yk4HNPz |
| Development Fund | https://app.streamflow.finance/contract/solana/mainnet/An9KNJscS6w1QE1eDenqpEVahbbMTX4ThCZVJZ2RAgpH |
| Airdrop Reserve | https://app.streamflow.finance/contract/solana/mainnet/GrKwNfP1hNqnuhNRXLTehYftbULzpArp9DUpVkGKBTn8 |
| DAO Treasury | https://app.streamflow.finance/contract/solana/mainnet/7CWGDNs2jjVgnqHHinrEBs5YCro2W6GCi7pefJN4aDYy |

---

### Mainnet Recipient Wallets

| Allocation | Recipient Address |
|---|---|
| Community Rewards | `5j5CeeSN7YTNFsyQB3AD7bJPZxbLWBAbonJNGFJZz2Ss` |
| Team Vesting | `4WBLoaZCJ7M9gu8jofJFiE63E3TLoodCpdXm87mxSM6W` |
| Strategic Partners | `2woW559GNzJEBxKEftsC75rhWYWs17kF59SJNKLF464h` |
| Liquidity Pool | `GU3aRrqpnsXfLt67uFHKACvT6YizFUxCZfnVNKndjave` |
| Development Fund | `CyhDYe2tA5Vm8SgX28Ph78DEVC5GRAfcUHMagJ89iXny` |
| Airdrop Reserve | `JDAGxXgWrAxwEBqZMGhtVpTsxSu6JtsEQcuWYtxoBT1a` |
| DAO Treasury | `3G5RUPKpy5QFrjzSCxoTi8j1etypXB1JD8exuv22V4nB` |

---

### Mainnet Deployment Transactions

| Step | Action | TX Signature |
|---|---|---|
| 1 | Create SPL Mint + Metadata | `5HDRCczFoVwBSvMaacyEDxmsFv3othCKuZy9yYCNsS14Pb83b6H3E8fvfjpkRHXLApEiQ1gPnU1vX7MYo21cmjDQ` |
| 2 | Mint 777,777,777 STAT | `comLfWSpBL8UU7zb3fUTHpPEWRVcxDbNrvb2yagP18CBGoyAB4gvRenFWRTEDmJxvLrCMU8McGx7bFBTjVr2rgP` |
| 3 | Transfer Mint Authority to Owner | `dHsxs52mYS6suqhA9uB756nUULmccd8PB2yVTzNUgBk8Jiw2JjvfA3gfvRvZCu9YwHzyXsaii9THchapdL7kytV` |

Verify any transaction: `https://solscan.io/tx/[SIGNATURE]`

---

## Devnet (Solana Devnet)

### Why there are no fixed devnet addresses

The deployment script (`scripts/deploy-stat-token.js`) behaves differently on devnet:

- If `PRIVATE_KEY` is not set in `.env`, the script **generates a fresh random keypair** each run and funds it via the Solana devnet airdrop faucet
- Because a new keypair is generated every run, a new token mint address is also generated every run
- Devnet streams are created against this fresh mint — so they also have new addresses each run
- **There are no permanent, reusable devnet addresses** — every devnet run produces a completely new set of addresses

This is intentional: devnet is for testing the deployment script itself, not for a persistent staging environment.

### How to run a devnet test deployment

1. Copy `.env.example` to `.env`
2. Leave `PRIVATE_KEY` blank (or remove it entirely)
3. Set `CLUSTER=devnet` and `RPC_URL=https://api.devnet.solana.com`
4. Leave all recipient addresses blank — temporary wallets are auto-generated
5. Run: `npm run deploy`
6. The script will print the freshly generated mint address and stream IDs in the console output — these are valid only for that single devnet run

---

## Quick Verification Links

| What | Link |
|---|---|
| STAT Token info | https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB |
| Owner wallet | https://solscan.io/account/2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn |
| All vesting streams | https://app.streamflow.finance (connect owner wallet → Outgoing) |
