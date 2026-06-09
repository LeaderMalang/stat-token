# STAT Token — Admin Operations Guide

**Audience:** Admin team  
**Purpose:** Day-to-day operating procedures for managing STAT token distribution

---

## Overview

As an admin you have three main responsibilities:

1. **Review proof submissions** — approve or reject activity claims from users
2. **Send STAT tokens** — transfer approved amounts to user wallets
3. **Monitor vesting streams** — track the 7 locked allocation contracts

All three tasks are described in full below.

---

## Daily Task: Reviewing Proof Submissions

### Step 1 — Open the tracker

Go to the Google Sheets admin tracker:
**https://docs.google.com/spreadsheets/d/1lCYBVoSPvDTjQm1-DUOvX7WHWLBUVaky__n3ME1CtzM/edit**

### Step 2 — Check the Proof Submissions tab

- Click the **Proof Submissions** tab at the bottom
- New pending submissions are highlighted in blue
- Each row contains: timestamp, name, email, wallet address, activity type, proof details, STAT requested, reference number

### Step 3 — Review a submission

For each pending submission:

1. Read the **Proof Details** column — the user has described what they did
2. Cross-check against the **Activity Type**:

| Activity | What to verify |
|---|---|
| Shopify Purchase | Check the order number exists in your Shopify admin |
| Referral | Confirm the referred person has signed up or made a purchase |
| Social Share | Open the link — confirm it is a real post, not deleted |
| Other | Use your judgment; ask for more info if unclear |

3. Verify the **Wallet Address** is a valid Solana address (32–44 characters, starts with a letter or number)
4. Confirm the **STAT Amount Requested** matches the correct reward rate:
   - Shopify Purchase: 1 STAT per $1 spent
   - Referral: 50 STAT per referral
   - Social Share: 10 STAT per post

### Step 4 — Approve or Reject

1. Click any cell in the row you want to act on (select the row)
2. Click **⚡ STAT Admin** in the toolbar
3. Choose **Approve selected submission** or **Reject selected submission**
4. For rejections, a dialog will ask for a reason — enter a brief explanation (e.g. "Order number not found")

After approving or rejecting:
- The row status updates (green = approved, red = rejected)
- The action is logged to the **Audit Log** tab with your email and a timestamp
- Approved rows are copied to the **Distribution Log** tab

---

## Sending STAT Tokens to Approved Users

Once a submission is approved, you need to manually send STAT tokens to the user's wallet.

### Step 1 — Get the wallet address

From the **Distribution Log** tab, copy the user's **Wallet Address**.

Paste it into Solscan to verify the wallet exists before sending:
```
https://solscan.io/account/[WALLET_ADDRESS]
```
If Solscan shows no account — the wallet address may be wrong. Contact the user to re-confirm before sending.

### Step 2 — Send tokens via Phantom

1. Open **Phantom** (the admin wallet at `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn`)
2. Click **Send**
3. Search for **STAT** in the token selector
4. Paste the recipient's wallet address
5. Enter the STAT amount to send
6. Review and click **Confirm**
7. Wait for confirmation (usually 1–5 seconds on Solana)

### Step 3 — Record the transaction

1. After sending, Phantom shows the transaction signature (a long string of characters)
2. Copy the full signature
3. Go back to the **Distribution Log** in Google Sheets
4. Find the user's row
5. Paste the signature into the **TX Signature** column
6. Change the **Status** column to **Sent**

---

## Issuing Shopify Discount Codes (Redemption Requests)

When a user wants to redeem STAT tokens for a discount:

### Step 1 — Verify their STAT balance on-chain

1. Get the user's wallet address
2. Open: `https://solscan.io/account/[WALLET_ADDRESS]`
3. Click the **Tokens** tab
4. Find **STAT** and check the balance
5. Confirm balance ≥ amount they want to redeem

If the balance is insufficient, reject the redemption request and inform the user.

### Step 2 — Create a discount code in Shopify

1. Log into Shopify admin at `https://[your-store].myshopify.com/admin`
2. Go to **Discounts → Create discount → Discount code**
3. Use this naming format: `STAT-[NAME]-[AMOUNT]` (e.g. `STAT-JOHN-100`)
4. Set the discount value according to the redemption rate table:

| STAT Redeemed | Discount |
|---|---|
| 50 STAT | 5% off |
| 100 STAT | 10% off |
| 200 STAT | 20% off |
| 500 STAT | $25 off |
| 1,000 STAT | $55 off |

5. Set **Usage limit: 1** and **Limit to one use per customer**
6. Set expiry to 90 days from today
7. Click **Save discount**

### Step 3 — Email the discount code to the user

Send from your business email:

> **Subject:** Your STAT Token Discount Code
>
> Hi [Name],
>
> Your redemption has been approved.
>
> **Discount Code:** `[CODE]`
> **Value:** [e.g. 10% off your entire order]
> **STAT Redeemed:** [amount]
> **Expires:** [date]
>
> Use this code at checkout: [your store URL]
>
> — The STAT Team

### Step 4 — Log in the tracker

In the **Distribution Log**, add a row:
- Reason: `Shopify Redemption`
- Notes: `Code: STAT-JOHN-100 / Expires: [date]`
- Status: `Sent`

---

## Monitoring Vesting Streams

The 7 token allocation streams are managed by Streamflow Finance. No daily action is required, but you should check them periodically.

### How to view streams

1. Go to: **https://app.streamflow.finance**
2. Connect the owner wallet (`2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn`)
3. Click **Outgoing** to see all 7 active streams
4. Each stream shows: recipient, total amount, released so far, next release

### Streams that require manual action

Streams 6 and 7 do **not** auto-withdraw. Recipients must claim tokens themselves. If a recipient asks why they haven't received tokens yet — direct them to:

1. Go to **https://app.streamflow.finance**
2. Connect their wallet
3. Click **Incoming**
4. Click **Withdraw** next to the stream
5. Confirm the transaction in their wallet

| Stream | Recipient | Withdrawal |
|---|---|---|
| Airdrop Reserve | `JDAGxXgWrAxwEBqZMGhtVpTsxSu6JtsEQcuWYtxoBT1a` | Manual — recipient must claim |
| DAO Treasury | `3G5RUPKpy5QFrjzSCxoTi8j1etypXB1JD8exuv22V4nB` | Manual — recipient must claim |

Streams 1–5 (Community Rewards, Team Vesting, Strategic Partners, Liquidity Pool, Development Fund) release automatically to recipients — no admin action needed.

---

## Admin Checklists

### Weekly admin checklist

- [ ] Review all new Proof Submissions — approve or reject each
- [ ] Send STAT to all approved users — record TX signatures
- [ ] Check Distribution Log for any rows stuck in "Pending" — follow up
- [ ] Check for redemption requests — issue Shopify codes if any pending

### Monthly admin checklist

- [ ] Log into Streamflow — review all 7 stream statuses
- [ ] Verify owner wallet STAT balance is sufficient for upcoming distributions
- [ ] Audit Log review — check for any anomalies or unusual patterns
- [ ] Update Shopify redemption rates if needed (business decision)

---

## Key Reference

| Item | Value |
|---|---|
| Admin Tracker | https://docs.google.com/spreadsheets/d/1lCYBVoSPvDTjQm1-DUOvX7WHWLBUVaky__n3ME1CtzM/edit |
| Proof Form | https://stat-token.netlify.app |
| Token on Solscan | https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB |
| Streamflow Streams | https://app.streamflow.finance |
| Owner Wallet | `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| STAT Mint Address | `CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB` |
