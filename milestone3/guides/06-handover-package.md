# STAT Token — Full Handover Package

**Project:** STAT Token Deployment & Distribution System  
**Prepared:** June 2026  
**Network:** Solana Mainnet Beta  
**Status:** All 3 milestones complete — fully handed over

---

## 1. Token Details

| Field | Value |
|---|---|
| Token Name | STAT Token |
| Symbol | STAT |
| Decimals | 6 |
| Total Supply | 777,777,777 STAT |
| Standard | SPL Token (Solana Program Library) |
| Network | Solana Mainnet Beta |
| Description | Powering the STAT Ecosystem |

---

## 2. Critical Addresses

> These addresses are permanent and cannot be changed. Store them safely.

| Role | Address |
|---|---|
| **Token Mint** | `CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB` |
| **Owner Wallet (Mint Authority)** | `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| **Owner Wallet (Freeze Authority)** | `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| Deployer Wallet (no ongoing role) | `9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg` |

Both mint authority and freeze authority were transferred from the deployer to the owner wallet during deployment. The deployer wallet has no further control over the token.

---

## 3. Vesting Stream Contracts (All 7)

All streams are live on Streamflow Finance. Click any link to verify on-chain.

| # | Allocation | STAT Amount | Cliff | Duration | Auto-Withdraw | Stream ID |
|---|---|---|---|---|---|---|
| 1 | Community Rewards | 309,563,294 | 3 months | 24 months | Yes | `DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS` |
| 2 | Team Vesting | 154,781,647 | 12 months | 36 months | Yes | `GBm77K7QSbALTdq1gJDMwk3wDcKyox46SNhPAnyEWkvB` |
| 3 | Strategic Partners | 116,086,234 | 6 months | 18 months | Yes | `G1TMcSqvKJ2EjUrQLou7RiqDDA18k8ycw1tv2VFyFHR5` |
| 4 | Liquidity Pool | 77,390,823 | None | Immediate | Yes | `9oeVBR5kSHn2Ldpx2QNNz4tSuGHckSbiGaAy2yk4HNPz` |
| 5 | Development Fund | 77,390,823 | None | 12 months | Yes | `An9KNJscS6w1QE1eDenqpEVahbbMTX4ThCZVJZ2RAgpH` |
| 6 | Airdrop Reserve | 23,217,246 | None | Immediate | **No — manual** | `GrKwNfP1hNqnuhNRXLTehYftbULzpArp9DUpVkGKBTn8` |
| 7 | DAO Treasury | 15,478,164 | None | 48 months | **No — manual** | `7CWGDNs2jjVgnqHHinrEBs5YCro2W6GCi7pefJN4aDYy` |

**Total vested:** 773,908,031 STAT  
**Residual in deployer wallet:** ~3,868,546 STAT (rounding residual — to be transferred to owner wallet)

### Streamflow direct links

| Stream | Link |
|---|---|
| Community Rewards | https://app.streamflow.finance/contract/solana/mainnet/DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS |
| Team Vesting | https://app.streamflow.finance/contract/solana/mainnet/GBm77K7QSbALTdq1gJDMwk3wDcKyox46SNhPAnyEWkvB |
| Strategic Partners | https://app.streamflow.finance/contract/solana/mainnet/G1TMcSqvKJ2EjUrQLou7RiqDDA18k8ycw1tv2VFyFHR5 |
| Liquidity Pool | https://app.streamflow.finance/contract/solana/mainnet/9oeVBR5kSHn2Ldpx2QNNz4tSuGHckSbiGaAy2yk4HNPz |
| Development Fund | https://app.streamflow.finance/contract/solana/mainnet/An9KNJscS6w1QE1eDenqpEVahbbMTX4ThCZVJZ2RAgpH |
| Airdrop Reserve | https://app.streamflow.finance/contract/solana/mainnet/GrKwNfP1hNqnuhNRXLTehYftbULzpArp9DUpVkGKBTn8 |
| DAO Treasury | https://app.streamflow.finance/contract/solana/mainnet/7CWGDNs2jjVgnqHHinrEBs5YCro2W6GCi7pefJN4aDYy |

---

## 4. Recipient Wallet Addresses

| Allocation | Recipient Wallet |
|---|---|
| Community Rewards | `5j5CeeSN7YTNFsyQB3AD7bJPZxbLWBAbonJNGFJZz2Ss` |
| Team Vesting | `4WBLoaZCJ7M9gu8jofJFiE63E3TLoodCpdXm87mxSM6W` |
| Strategic Partners | `2woW559GNzJEBxKEftsC75rhWYWs17kF59SJNKLF464h` |
| Liquidity Pool | `GU3aRrqpnsXfLt67uFHKACvT6YizFUxCZfnVNKndjave` |
| Development Fund | `CyhDYe2tA5Vm8SgX28Ph78DEVC5GRAfcUHMagJ89iXny` |
| Airdrop Reserve | `JDAGxXgWrAxwEBqZMGhtVpTsxSu6JtsEQcuWYtxoBT1a` |
| DAO Treasury | `3G5RUPKpy5QFrjzSCxoTi8j1etypXB1JD8exuv22V4nB` |

---

## 5. On-Chain Deployment Transactions

### Phase 1 — Token Setup

| Step | Action | Transaction Signature |
|---|---|---|
| 1 | Create SPL Mint + Metadata | `5HDRCczFoVwBSvMaacyEDxmsFv3othCKuZy9yYCNsS14Pb83b6H3E8fvfjpkRHXLApEiQ1gPnU1vX7MYo21cmjDQ` |
| 2 | Mint 777,777,777 STAT | `comLfWSpBL8UU7zb3fUTHpPEWRVcxDbNrvb2yagP18CBGoyAB4gvRenFWRTEDmJxvLrCMU8McGx7bFBTjVr2rgP` |
| 3 | Transfer Mint Authority to Owner | `dHsxs52mYS6suqhA9uB756nUULmccd8PB2yVTzNUgBk8Jiw2JjvfA3gfvRvZCu9YwHzyXsaii9THchapdL7kytV` |

Verify any transaction at: `https://solscan.io/tx/[SIGNATURE]`

### Phase 2 — Vesting Stream Creation

Each stream was created in a single on-chain transaction. The stream contract ID doubles as the account address, searchable on Solscan.

| Allocation | Stream Contract |
|---|---|
| Community Rewards | `DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS` |
| Team Vesting | `GBm77K7QSbALTdq1gJDMwk3wDcKyox46SNhPAnyEWkvB` |
| Strategic Partners | `G1TMcSqvKJ2EjUrQLou7RiqDDA18k8ycw1tv2VFyFHR5` |
| Liquidity Pool | `9oeVBR5kSHn2Ldpx2QNNz4tSuGHckSbiGaAy2yk4HNPz` |
| Development Fund | `An9KNJscS6w1QE1eDenqpEVahbbMTX4ThCZVJZ2RAgpH` |
| Airdrop Reserve | `GrKwNfP1hNqnuhNRXLTehYftbULzpArp9DUpVkGKBTn8` |
| DAO Treasury | `7CWGDNs2jjVgnqHHinrEBs5YCro2W6GCi7pefJN4aDYy` |

---

## 6. Deployment Cost Summary

| Category | SOL |
|---|---|
| Total SOL funded | ~2.7728 SOL |
| SOL remaining in deployer | 0.0757 SOL |
| **Total SOL spent** | **~2.6971 SOL** |

| Cost Type | Amount |
|---|---|
| Gas fees (10 transactions) | ~0.000090 SOL (~$0.02 USD) |
| Account rent deposits (recoverable) | ~0.105 SOL |
| Streamflow platform deposits | ~2.596 SOL |

Streams 6 & 7 were deployed with manual withdrawal (instead of automatic), saving approximately **1.5 SOL** compared to the full automatic deployment cost.

---

## 7. Live System URLs

| System | URL |
|---|---|
| **Proof Submission Form** | https://stat-token.netlify.app |
| **Admin Tracker (Google Sheets)** | https://docs.google.com/spreadsheets/d/1lCYBVoSPvDTjQm1-DUOvX7WHWLBUVaky__n3ME1CtzM/edit |
| STAT Token on Solscan | https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB |
| Streamflow Dashboard | https://app.streamflow.finance |
| Phantom Wallet | https://phantom.app |
| Solflare Wallet | https://solflare.com |

---

## 8. Project File Structure

```
stat-token-deployment/
├── scripts/
│   ├── deploy-stat-token.js       ← Original mainnet deploy script
│   └── resume-vesting.js          ← Resume script (used for streams 4–7)
├── milestone2/
│   ├── forms/
│   │   └── proof-submission.html  ← Live at stat-token.netlify.app
│   ├── tracker/
│   │   └── Code.gs                ← Google Apps Script (live in Sheets)
│   ├── guides/
│   │   ├── phantom-wallet-guide.md
│   │   ├── solflare-wallet-guide.md
│   │   ├── shopify-redemption-guide.md
│   │   └── qr-code-guide.md
│   └── README.md
├── milestone3/
│   └── guides/
│       ├── 01-setup-walkthrough.md
│       ├── 02-admin-operations-guide.md
│       ├── 03-user-guide.md
│       ├── 04-security-best-practices.md
│       ├── 05-troubleshooting-guide.md
│       └── 06-handover-package.md  ← This file
├── STAT_Deployment_Report.md       ← Full gas cost report
└── package.json
```

---

## 9. Pending Action (Owner)

One item remains outstanding:

**Transfer the ~3,868,546 STAT residual** from the deployer wallet to the owner wallet.

- From: `9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg` (deployer)
- To: `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` (owner)

This can be done via Phantom — send STAT from the deployer wallet to the owner wallet. The amount is a rounding residual from the 0.5% Streamflow protocol fee calculation.

---

## 10. Final Project Summary

| Milestone | Scope | Status |
|---|---|---|
| 1 — Token Deployment | STAT SPL token, 7 vesting streams, authority transfer | ✅ Complete — approved |
| 2 — User Interfaces | Wallet guides, admin tracker, proof form, Shopify guide, QR guide | ✅ Complete — approved |
| 3 — Documentation & Handover | Setup guide, admin ops, user guide, security, troubleshooting, handover | ✅ Complete |

**The STAT token ecosystem is fully live, documented, and handed over.**

All contracts are immutable and publicly verifiable on Solana mainnet. The distribution system (Google Sheets + Netlify form) is live and operational. All documentation has been delivered.

---

## 11. Post-Handover Support Notes

- Vesting streams run automatically until their scheduled end dates — no maintenance required
- The Google Apps Script Web App may need to be re-deployed if Google changes the URL (unlikely but possible — check if the form stops submitting)
- Streamflow may occasionally have planned maintenance — monitor **https://status.streamflow.finance** if streams seem delayed
- For future token distribution needs (airdrops, new allocations), new SPL token transfer transactions can be issued from the owner wallet using Phantom or Solflare directly

---

*All smart contract addresses, transaction signatures, and stream IDs in this document are permanent, on-chain records on Solana mainnet. They can be independently verified by anyone using Solscan or the Streamflow app.*
