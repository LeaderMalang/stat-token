# Shopify Redemption Integration Guide — STAT Token

**For:** Admin team  
**Purpose:** How to verify STAT token balances and issue Shopify discount codes to users who redeem their tokens

---

## Overview — How the Redemption System Works

```
User earns STAT tokens (purchase / referral / activity)
        ↓
User submits Proof Submission Form (wallet address + activity proof)
        ↓
Admin reviews submission in Google Sheets tracker (approve / reject)
        ↓
Admin sends STAT tokens to user's wallet via Phantom/Solflare
        ↓
User requests redemption (submits wallet + amount to redeem)
        ↓
Admin verifies on-chain STAT balance on Solscan
        ↓
Admin creates discount code in Shopify → sends to user's email
        ↓
User applies discount code at checkout
```

---

## Part 1 — STAT Redemption Rates

Configure these rates in your Shopify admin. Adjust as needed.

| STAT Amount | Discount Value | Type |
|---|---|---|
| 50 STAT | 5% off entire order | Percentage |
| 100 STAT | 10% off entire order | Percentage |
| 200 STAT | 20% off entire order | Percentage |
| 500 STAT | $25 off (fixed amount) | Fixed Amount |
| 1,000 STAT | $55 off (fixed amount) | Fixed Amount |

> **Note:** Define your own rates with the client before launch. The table above is a suggested starting point.

---

## Part 2 — Verifying a User's STAT Balance (Admin)

Before issuing any discount code, verify the user actually holds the STAT tokens on-chain.

### Step-by-step verification

1. Get the user's wallet address from the Google Sheets tracker or their redemption request
2. Go to: **https://solscan.io/account/[WALLET_ADDRESS]**
   - Example: `https://solscan.io/account/9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg`
3. Click the **Tokens** tab on the Solscan page
4. Look for **STAT** in the token list
5. Note the **Balance** (how many STAT tokens they hold)
6. Confirm the balance is ≥ the amount they want to redeem

> **Token mint to verify:** `CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB`  
> If STAT does not appear in their token list, their balance is 0.

### What to do if balance is insufficient

- If balance < requested redemption: reject the redemption request and inform the user
- If balance = 0: the user may have used the wrong wallet address — ask them to recheck

---

## Part 3 — Creating a Discount Code in Shopify (Admin)

### Step 1 — Open Shopify Discounts

1. Log into your Shopify admin at **https://[your-store].myshopify.com/admin**
2. In the left sidebar, click **Discounts**
3. Click **Create discount** → **Discount code**

### Step 2 — Configure the Discount

**Discount code name:**
Use a clear, traceable format so you can match codes to users:
```
STAT-[USERNAME]-[AMOUNT]
```
Examples: `STAT-JOHN-100`, `STAT-SARA-200`

Or use an auto-generated random code and record it in the tracker.

**Discount type:** Choose one:
- **Percentage** (e.g. 10% off)
- **Fixed amount** (e.g. $10 off)

**Applies to:** Entire order (recommended) or specific products

**Minimum requirements:**
- Set a minimum order amount if desired (e.g. $20 minimum purchase)

**Usage limits:**
- ✅ **Limit to one use per customer** — important to prevent reuse
- ✅ **Limit number of times this discount can be used in total: 1**

**Active dates:** Set an expiry date (recommended: 90 days from issue)

### Step 3 — Save the Code

1. Click **Save discount**
2. Copy the discount code
3. Record it in the Google Sheets tracker (Distribution Log tab → Notes column)

### Step 4 — Send the Code to the User

Email the user with the following template:

---

> **Subject:** Your STAT Token Discount Code is Ready!
>
> Hi [Name],
>
> Your STAT token redemption has been approved! Here are your discount details:
>
> **Discount Code:** `[CODE]`  
> **Discount Value:** [e.g. 10% off your entire order]  
> **STAT Redeemed:** [e.g. 100 STAT]  
> **Expires:** [Date — 90 days from today]
>
> To use your code:
> 1. Visit our store: [your Shopify store URL]
> 2. Add items to your cart
> 3. At checkout, enter the code: **[CODE]**
> 4. The discount will be applied automatically
>
> Thank you for being part of the STAT ecosystem!
>
> — The STAT Team

---

## Part 4 — Tracking Redemptions in Google Sheets

After issuing a discount code, log it in the Distribution Log:

| Column | What to enter |
|---|---|
| Recipient Name | User's name |
| Wallet Address | Their Solana wallet |
| STAT Amount | Amount redeemed |
| Reason / Category | "Shopify Redemption – 10%" |
| TX Signature | N/A (admin held tokens — no TX needed) or mark tokens as burned |
| Status | Sent |
| Notes | Shopify code: STAT-JOHN-100 / Expires: [date] |

---

## Part 5 — What Happens to the Redeemed STAT Tokens?

When a user "redeems" STAT tokens for a discount, the tokens do not automatically transfer on-chain — this is a manually managed system. You have two options:

### Option A: Admin holds a redemption wallet
- Users send their STAT tokens to a designated **redemption wallet** address
- Admin verifies receipt on Solscan before issuing the discount code
- Tokens accumulate in the redemption wallet (can be burned or recycled)

**Redemption wallet address to publish to users:** _(Set this up and add here)_

### Option B: Balance verification only (no token transfer)
- User keeps their tokens in their wallet
- Admin verifies they have sufficient balance
- Admin deducts the redemption amount in the Google Sheets tracker (manual accounting)
- Simpler but relies on trust / admin tracking

> **Recommendation:** Start with Option B for simplicity. Move to Option A if fraud becomes a concern.

---

## Part 6 — Shopify Automation (Optional — Future Enhancement)

For higher volume, you can automate discount code creation using the **Shopify API**:

- **Shopify Discount Codes API** — create codes programmatically
- **Zapier / Make (Integromat)** — trigger code creation when a Google Sheets row is approved
- **Shopify Flow** — built-in automation for Shopify Plus stores

This automation is beyond the current milestone scope and can be added in a future phase.

---

## Quick Reference — Admin Redemption Checklist

For every redemption request, complete these steps:

- [ ] Receive redemption request (email / form submission)
- [ ] Verify wallet address on Solscan — confirm STAT balance
- [ ] Create discount code in Shopify with 1-use limit
- [ ] Log in Google Sheets Distribution Log
- [ ] Send discount code to user via email
- [ ] Mark as "Sent" in tracker

---

## Shopify Resources

- Shopify Discounts Help: https://help.shopify.com/en/manual/discounts
- Shopify Discount Codes API: https://shopify.dev/docs/api/admin-rest/discount-codes
- Solscan (verify balances): https://solscan.io
