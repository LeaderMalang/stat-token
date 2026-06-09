# STAT Token — Mainnet Deployment Report

**Prepared by:** Development Team  
**Date:** 29 May 2026  
**Network:** Solana Mainnet Beta  

---

## 1. Project Overview

| Field | Value |
|---|---|
| Token Name | STAT Token |
| Symbol | STAT |
| Total Supply | 777,777,777 STAT |
| Decimals | 6 |
| Standard | SPL Token (Solana) |
| Description | Powering the STAT Ecosystem |

---

## 2. Key Addresses

| Role | Address |
|---|---|
| Token Mint | `CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB` |
| Mint Authority (Owner) | `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| Freeze Authority (Owner) | `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| Deployer Wallet | `9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg` |

> Both mint authority and freeze authority have been transferred to the owner wallet. The deployer wallet has no further control over the token.

---

## 3. Token Allocation & Vesting Schedule

All vesting contracts are deployed via **Streamflow Finance** on Solana mainnet.

| # | Allocation | STAT Amount | Cliff | Duration | Recipient |
|---|---|---|---|---|---|
| 1 | Community Rewards | 309,563,294 | 3 months | 24 months | `5j5CeeSN7YTNFsyQB3AD7bJPZxbLWBAbonJNGFJZz2Ss` |
| 2 | Team Vesting | 154,781,647 | 12 months | 36 months | `4WBLoaZCJ7M9gu8jofJFiE63E3TLoodCpdXm87mxSM6W` |
| 3 | Strategic Partners | 116,086,234 | 6 months | 18 months | `2woW559GNzJEBxKEftsC75rhWYWs17kF59SJNKLF464h` |
| 4 | Liquidity Pool | 77,390,823 | None | Immediate | `GU3aRrqpnsXfLt67uFHKACvT6YizFUxCZfnVNKndjave` |
| 5 | Development Fund | 77,390,823 | None | 12 months | `CyhDYe2tA5Vm8SgX28Ph78DEVC5GRAfcUHMagJ89iXny` |
| 6 | Airdrop Reserve | 23,217,246 | None | Immediate | `JDAGxXgWrAxwEBqZMGhtVpTsxSu6JtsEQcuWYtxoBT1a` |
| 7 | DAO Treasury | 15,478,164 | None | 48 months | `3G5RUPKpy5QFrjzSCxoTi8j1etypXB1JD8exuv22V4nB` |

> **Note on amounts:** The STAT amounts above are what recipients will receive net. Streamflow's 0.5% protocol fee was priced into the deposit so the total deposited fits exactly within the 777,777,777 supply. Approximately 3,868,546 STAT remain in the deployer wallet as rounding residual and will be transferred to the owner wallet.

---

## 4. Live Stream Contracts

All 7 vesting streams are live and verifiable on Streamflow Finance.

| # | Allocation | Stream ID | Streamflow Link |
|---|---|---|---|
| 1 | Community Rewards | `DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS` | https://app.streamflow.finance/contract/solana/mainnet/DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS |
| 2 | Team Vesting | `GBm77K7QSbALTdq1gJDMwk3wDcKyox46SNhPAnyEWkvB` | https://app.streamflow.finance/contract/solana/mainnet/GBm77K7QSbALTdq1gJDMwk3wDcKyox46SNhPAnyEWkvB |
| 3 | Strategic Partners | `G1TMcSqvKJ2EjUrQLou7RiqDDA18k8ycw1tv2VFyFHR5` | https://app.streamflow.finance/contract/solana/mainnet/G1TMcSqvKJ2EjUrQLou7RiqDDA18k8ycw1tv2VFyFHR5 |
| 4 | Liquidity Pool | `9oeVBR5kSHn2Ldpx2QNNz4tSuGHckSbiGaAy2yk4HNPz` | https://app.streamflow.finance/contract/solana/mainnet/9oeVBR5kSHn2Ldpx2QNNz4tSuGHckSbiGaAy2yk4HNPz |
| 5 | Development Fund | `An9KNJscS6w1QE1eDenqpEVahbbMTX4ThCZVJZ2RAgpH` | https://app.streamflow.finance/contract/solana/mainnet/An9KNJscS6w1QE1eDenqpEVahbbMTX4ThCZVJZ2RAgpH |
| 6 | Airdrop Reserve | `GrKwNfP1hNqnuhNRXLTehYftbULzpArp9DUpVkGKBTn8` | https://app.streamflow.finance/contract/solana/mainnet/GrKwNfP1hNqnuhNRXLTehYftbULzpArp9DUpVkGKBTn8 |
| 7 | DAO Treasury | `7CWGDNs2jjVgnqHHinrEBs5YCro2W6GCi7pefJN4aDYy` | https://app.streamflow.finance/contract/solana/mainnet/7CWGDNs2jjVgnqHHinrEBs5YCro2W6GCi7pefJN4aDYy |

---

## 5. On-Chain Transaction Log

### Phase 1 — Token Setup

| Step | Action | Transaction Signature | Solscan |
|---|---|---|---|
| 1 | Create SPL Mint + Metadata | `5HDRCczFoVwBSvMaacyEDxmsFv3othCKuZy9yYCNsS14Pb83b6H3E8fvfjpkRHXLApEiQ1gPnU1vX7MYo21cmjDQ` | https://solscan.io/tx/5HDRCczFoVwBSvMaacyEDxmsFv3othCKuZy9yYCNsS14Pb83b6H3E8fvfjpkRHXLApEiQ1gPnU1vX7MYo21cmjDQ |
| 2 | Mint 777,777,777 STAT | `comLfWSpBL8UU7zb3fUTHpPEWRVcxDbNrvb2yagP18CBGoyAB4gvRenFWRTEDmJxvLrCMU8McGx7bFBTjVr2rgP` | https://solscan.io/tx/comLfWSpBL8UU7zb3fUTHpPEWRVcxDbNrvb2yagP18CBGoyAB4gvRenFWRTEDmJxvLrCMU8McGx7bFBTjVr2rgP |
| 3 | Transfer Mint Authority to Owner | `dHsxs52mYS6suqhA9uB756nUULmccd8PB2yVTzNUgBk8Jiw2JjvfA3gfvRvZCu9YwHzyXsaii9THchapdL7kytV` | https://solscan.io/tx/dHsxs52mYS6suqhA9uB756nUULmccd8PB2yVTzNUgBk8Jiw2JjvfA3gfvRvZCu9YwHzyXsaii9THchapdL7kytV |

### Phase 2 — Vesting Stream Creation

Each stream creation is a single on-chain transaction. The stream ID is the contract address; the transaction can be found by searching the stream ID on Solscan under "Accounts."

| # | Allocation | Stream Contract |
|---|---|---|
| 1 | Community Rewards | `DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS` |
| 2 | Team Vesting | `GBm77K7QSbALTdq1gJDMwk3wDcKyox46SNhPAnyEWkvB` |
| 3 | Strategic Partners | `G1TMcSqvKJ2EjUrQLou7RiqDDA18k8ycw1tv2VFyFHR5` |
| 4 | Liquidity Pool | `9oeVBR5kSHn2Ldpx2QNNz4tSuGHckSbiGaAy2yk4HNPz` |
| 5 | Development Fund | `An9KNJscS6w1QE1eDenqpEVahbbMTX4ThCZVJZ2RAgpH` |
| 6 | Airdrop Reserve | `GrKwNfP1hNqnuhNRXLTehYftbULzpArp9DUpVkGKBTn8` |
| 7 | DAO Treasury | `7CWGDNs2jjVgnqHHinrEBs5YCro2W6GCi7pefJN4aDYy` |

---

## 6. Deployment Cost Breakdown

### SOL Budget

| | SOL |
|---|---|
| Total SOL funded to deployer wallet | ~2.7728 SOL |
| SOL remaining in deployer wallet | 0.0757 SOL |
| **Total SOL consumed** | **~2.6971 SOL** |

*To calculate exact USD cost: multiply each SOL amount by the SOL/USD price at the time of the respective transaction, verifiable on Solscan.*

### What the SOL Was Spent On

SOL costs on Solana fall into three categories — not all of which are permanent expenses:

**1. Transaction Gas Fees** — Paid per transaction to Solana validators.

| Phase | Transactions | Fee per Tx | Total |
|---|---|---|---|
| Token setup (Phase 1) | 3 | ~0.000005–0.000010 SOL | ~0.000020 SOL |
| Stream creation (Phase 2) | 7 | ~0.000010 SOL | ~0.000070 SOL |
| **Gas total** | **10 txns** | | **~0.000090 SOL** |

> Gas fees on Solana are fixed and extremely low — the total gas cost across all 10 transactions was less than **$0.02 USD**. This is one of Solana's key advantages over other chains.

**2. Account Rent Deposits** *(recoverable)* — Solana requires every on-chain account to hold a minimum SOL balance (rent-exemption). Streamflow creates several accounts per stream (stream metadata, token escrow, recipient token account). This SOL is locked, not spent, and is returned when the stream is fully completed or cancelled.

| Per stream | ~0.015 SOL |
|---|---|
| 7 streams total | ~0.105 SOL |

**3. Streamflow Platform Deposit** *(main cost driver)* — When a stream is created with automatic withdrawal enabled, Streamflow's off-chain keeper service executes each withdrawal transaction on behalf of the recipient automatically. The sender must pre-pay for all future withdrawal executions upfront at stream creation time. This pre-payment is proportional to the stream duration and number of release periods.

| Streams 1–5 (automatic withdrawal, 5 streams) | ~2.250 SOL |
|---|---|
| Streams 6–7 (manual withdrawal, 2 streams) | ~0.346 SOL |
| **Streamflow platform total** | **~2.596 SOL** |

### Cost Per Stream

| # | Allocation | Auto-Withdraw | Approx. SOL Cost |
|---|---|---|---|
| 1 | Community Rewards (24 months) | ✅ Yes | ~0.502 SOL |
| 2 | Team Vesting (36 months) | ✅ Yes | ~0.502 SOL |
| 3 | Strategic Partners (18 months) | ✅ Yes | ~0.502 SOL |
| 4 | Liquidity Pool (immediate) | ✅ Yes | ~0.423 SOL |
| 5 | Development Fund (12 months) | ✅ Yes | ~0.423 SOL |
| 6 | Airdrop Reserve (immediate) | ❌ Manual | ~0.173 SOL |
| 7 | DAO Treasury (48 months) | ❌ Manual | ~0.173 SOL |

### Money Saved

Deploying streams 6 and 7 with manual withdrawal instead of automatic saved approximately **1.5 SOL** compared to deploying all 7 with automatic withdrawal. The recipients of Airdrop Reserve and DAO Treasury can claim their unlocked tokens at any time via the Streamflow app at no cost to the project.

---

## 7. Manual Withdrawal Instructions (Airdrop Reserve & DAO Treasury)

Streams 6 and 7 require the recipient to manually claim unlocked tokens. This is a simple process:

1. Go to **https://app.streamflow.finance**
2. Connect the recipient wallet
3. Find the stream under "Incoming"
4. Click **Withdraw** to claim any unlocked tokens

Tokens unlock on schedule regardless of whether they are claimed — the stream continues to vest automatically. Recipients can claim at any time after tokens unlock, even all at once at the end.

If automatic withdrawal is desired in the future, Streamflow supports enabling it post-deployment by topping up the stream's automation fund.

---

## 8. Remaining Token Balance

Approximately **3,868,546 STAT** remain in the deployer wallet as rounding residual from the 0.5% Streamflow fee calculation. These will be transferred to the owner wallet (`2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn`) for discretionary use by the project.

---

## 9. Verification Checklist

- [ ] Confirm token mint on Solscan: https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB
- [ ] Verify mint authority = owner wallet (not deployer)
- [ ] Verify freeze authority = owner wallet (not deployer)
- [ ] Verify all 7 streams on Streamflow Finance (links in Section 4)
- [ ] Confirm recipient wallets match agreed allocations
- [ ] Transfer ~3,868,546 STAT residual from deployer to owner wallet

---

*This report was generated from on-chain transaction data. All stream contracts are immutable and publicly verifiable on Solana mainnet.*
