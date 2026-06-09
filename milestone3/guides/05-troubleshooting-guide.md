# STAT Token — Troubleshooting Guide

**Audience:** Admin team and end users  
**Purpose:** Diagnose and fix the most common issues across the STAT ecosystem

---

## Form Submissions

### Problem: Form submits but nothing appears in Google Sheets

**Most likely cause:** The Apps Script Web App URL in the form is wrong.

**Fix:**
1. Open the Google Sheet → Extensions → Apps Script
2. Click **Deploy → Manage Deployments**
3. Copy the **Web App URL** — it must look like:
   ```
   https://script.google.com/macros/s/AKfycb.../exec
   ```
   It must end in `/exec` — not `/dev` and not a `googleusercontent.com` URL
4. Open `milestone2/forms/proof-submission.html` in a text editor
5. Find the `APPS_SCRIPT_URL` constant and replace the URL
6. Re-upload the updated file to Netlify (drag and drop again)
7. Test by submitting the form — the row should appear in the Proof Submissions tab within 10 seconds

**Second possible cause:** The Apps Script has not been deployed as a Web App, or "Who has access" is not set to "Anyone."

**Fix:**
1. In Apps Script, click **Deploy → New deployment**
2. Set **Who has access: Anyone**
3. Click **Deploy** and copy the new URL
4. Update the form with the new URL as above

---

### Problem: Form shows "Submission failed" error

**Cause:** Network error or the fetch request was blocked.

**Fix:**
1. Check your internet connection
2. Make sure you are accessing the form from a live hosted URL (not `file://` on your local computer — no-cors POST does not work locally)
3. Open your browser's developer tools (F12 → Console) and look for error messages
4. If you see a CORS error, re-check the Apps Script URL format (must end in `/exec`)

---

### Problem: Form shows success but I want to check if it actually sent

The form uses `no-cors` mode which returns an opaque response — the browser cannot read whether the server returned a success or error. The form always shows success if the network request did not throw an exception.

**To verify:** Check the Proof Submissions tab in Google Sheets after submitting. If a row appeared, the request reached Apps Script successfully.

---

## Google Sheets / Apps Script

### Problem: The ⚡ STAT Admin menu is missing

**Fix:**
1. Reload the Google Sheet (`Ctrl+R` / `Cmd+R`)
2. If still missing, re-run the `onOpen` function:
   - Go to Extensions → Apps Script
   - Select `onOpen` in the function dropdown
   - Click Run ▶
3. Return to the spreadsheet — the menu should reappear

---

### Problem: Approve/Reject says "No row selected"

**Fix:** Click directly on a cell inside the data row you want to approve or reject. The script reads the currently active row from your cursor position. Make sure you click inside the row (not the header row) before using the menu.

---

### Problem: `setupSheets()` fails with "Permission denied"

**Fix:**
1. In Apps Script, click **Run** again
2. When the permissions dialog appears, click **Review permissions**
3. Choose your Google account
4. Click **Advanced → Go to STAT Tracker (unsafe)** (this is your own code — the warning is standard for personal scripts)
5. Click **Allow**

---

### Problem: Form submissions are appearing in the wrong tab

**Cause:** `setupSheets()` was not run, or the sheet tabs were manually renamed.

**Fix:**
1. Check that these three tabs exist with these exact names:
   - `Distribution Log`
   - `Proof Submissions`
   - `Audit Log`
2. If any tab is missing or renamed, run `setupSheets()` again (it only creates missing tabs — it will not overwrite existing data)

---

## STAT Token / Wallet

### Problem: STAT tokens not showing in Phantom after they were sent

**Fix:**
1. In Phantom, click the **+** icon (add token)
2. Search for **STAT** or paste the mint address:
   ```
   CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB
   ```
3. Click **Add**
4. STAT should now appear in your token list

If STAT still shows 0 after adding:
- Confirm the TX was actually sent — open Solscan and search the TX signature
- Confirm the sender sent to the correct wallet address (verify on Solscan under the receiving wallet's token accounts)

---

### Problem: Solscan shows the wallet does not exist

A Solana wallet address only appears on Solscan after its first transaction. A freshly created wallet with 0 SOL and no tokens will not appear.

**This is normal.** Once tokens are sent to the wallet, it becomes visible on Solscan.

---

### Problem: STAT balance on Solscan looks wrong (shows more decimals than expected)

STAT has **6 decimal places**. When reading raw on-chain data, the amount shown may be in the smallest unit (micro-STAT).

Example: If the raw balance shows `100000000`, divide by 10^6 = **100 STAT**.

Phantom and Solscan's token view handle this automatically and show the correct human-readable amount.

---

### Problem: Token does not appear on Solscan token list

1. Go to: `https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB`
2. If this returns "not found," use the full search on Solscan's main page with the mint address
3. The token is verified on mainnet — if Solscan is slow, wait a few minutes and try again

---

## Streamflow Vesting Streams

### Problem: Recipient says they have not received any STAT from vesting

**For streams 1–5** (Community Rewards, Team Vesting, Strategic Partners, Liquidity Pool, Development Fund):
- These streams use automatic withdrawal — Streamflow's keeper service sends tokens automatically
- If tokens have not arrived, check the stream status at Streamflow:
  ```
  https://app.streamflow.finance/contract/solana/mainnet/[STREAM_ID]
  ```
- Check whether tokens are "released but not withdrawn" vs "not yet released" (cliff period still active)

**For streams 6–7** (Airdrop Reserve, DAO Treasury):
- These require **manual withdrawal** — the recipient must claim tokens themselves
- Direct the recipient to:
  1. Go to **https://app.streamflow.finance**
  2. Connect their wallet
  3. Click **Incoming**
  4. Click **Withdraw** next to the stream

---

### Problem: Streamflow shows stream as "cancelled"

A cancelled stream means the sender cancelled it, returning unvested tokens to the sender wallet. This should not happen without deliberate action.

- Check the Streamflow transaction history for the stream
- Contact the admin team to investigate

---

### Problem: Streamflow stream ID not found

Verify the stream IDs from the Handover Package (`06-handover-package.md`). All 7 stream IDs are listed there with direct Streamflow links.

---

## Shopify Discount Codes

### Problem: User says "discount code is invalid"

Possible causes:
1. **Code was already used** — Shopify's usage limit of 1 was triggered
2. **Code expired** — check the expiry date in Shopify admin
3. **Code was mistyped** — codes are case-insensitive but verify there are no extra spaces
4. **Wrong store** — confirm the user is entering the code at the correct Shopify store URL

**Fix:** In Shopify admin → Discounts → search for the code → check status and usage

---

### Problem: Discount code applied but wrong amount was deducted

- Check the discount configuration in Shopify admin — confirm it is percentage vs fixed amount
- Confirm the user's order met the minimum purchase requirement (if set)

---

## General

### Problem: I need to verify a wallet address or transaction

Use Solscan:
- Wallet: `https://solscan.io/account/[ADDRESS]`
- Transaction: `https://solscan.io/tx/[SIGNATURE]`
- Token: `https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB`

### Problem: I accidentally approved the wrong submission

There is no undo for approve/reject actions — the Audit Log records the action permanently. To handle this:
1. Note the row in the Distribution Log
2. Do not send STAT tokens to that wallet
3. Add a note in the Notes column explaining the error
4. Change the status manually to `Error – do not send`

---

## Still stuck?

If none of the above fixes your issue:
1. Check the Audit Log tab for any error messages logged by Apps Script
2. Open Apps Script editor → View → Logs to see any runtime errors from recent runs
3. Check the browser console (F12 → Console) on the form page for client-side errors
4. Contact the development team with a description of the issue and any error messages you see
