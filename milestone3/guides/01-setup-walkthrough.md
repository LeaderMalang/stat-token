# STAT Token — Complete Setup Walkthrough

**Audience:** New team member or client onboarding to the STAT ecosystem  
**Time required:** ~30 minutes  
**Prerequisites:** Google account, internet browser

---

## What This Guide Covers

This guide walks through setting up the entire STAT token management system from scratch — from verifying the live token on Solana to having the admin tracker and proof submission form running end-to-end.

The token is already deployed on mainnet. You do not need to redeploy anything.

---

## Part 1 — Verify the Live Token (5 minutes)

Before doing anything else, confirm the STAT token is live and correctly configured.

### 1.1 — Check the token mint

1. Open: **https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB**
2. Confirm you see:
   - **Name:** STAT Token
   - **Symbol:** STAT
   - **Decimals:** 6
   - **Total Supply:** 777,777,777
   - **Mint Authority:** `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn`
   - **Freeze Authority:** `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn`

### 1.2 — Verify vesting streams

All 7 token allocation streams are live on Streamflow Finance. Spot-check at least one:

1. Open: **https://app.streamflow.finance/contract/solana/mainnet/DnuA9kWzkjwVd2kD9FeEexZ2iu41JEKq7e7ANHeaUCTS**
2. You should see the Community Rewards stream, locked STAT balance, and vesting schedule

Full stream list is in the Handover Package (`06-handover-package.md`).

---

## Part 2 — Set Up the Admin Tracker in Google Sheets (10 minutes)

The admin tracker is a Google Sheets spreadsheet powered by a Google Apps Script backend. It handles proof submission intake, approve/reject workflow, and the distribution log.

### 2.1 — Create a new spreadsheet

1. Go to **https://sheets.google.com**
2. Click **+ Blank**
3. Name it: **STAT Token Admin Tracker**

### 2.2 — Install the Apps Script

1. In the spreadsheet, click **Extensions → Apps Script**
2. A new tab opens with a code editor
3. Delete all the default code
4. Open the file `milestone2/tracker/Code.gs` and copy its entire contents
5. Paste into the Apps Script editor
6. Click the **Save** icon (floppy disk) or press `Ctrl+S`

### 2.3 — Run the setup function

1. In the function dropdown (top toolbar), select **`setupSheets`**
2. Click **Run ▶**
3. A permissions dialog will appear — click **Review permissions**
4. Choose your Google account
5. Click **Advanced → Go to STAT Tracker (unsafe)** (Google's warning for personal scripts — this is your own code)
6. Click **Allow**

After a few seconds, three tabs appear in your spreadsheet:
- **Distribution Log** — records of all STAT sent to users
- **Proof Submissions** — incoming form submissions awaiting review
- **Audit Log** — timestamped record of every approve/reject action

A custom **⚡ STAT Admin** menu also appears in the spreadsheet toolbar.

### 2.4 — Set your admin email

1. Back in the Apps Script editor, look for this line near the top:
   ```
   const ADMIN_EMAIL = "your-email@example.com";
   ```
2. Replace with your actual email address
3. Save

### 2.5 — Deploy as a Web App

This step creates the API endpoint that the proof submission form posts data to.

1. In Apps Script, click **Deploy → New deployment**
2. Click the gear icon ⚙ next to "Type" → select **Web app**
3. Set these options:
   - **Description:** STAT Tracker API
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**
5. Copy the Web App URL — it looks like:
   ```
   https://script.google.com/macros/s/AKfycb.../exec
   ```
6. Keep this URL for the next step

> **Important:** This URL must end in `/exec`. If it ends in `/dev` it is a test URL — do not use it in production.

---

## Part 3 — Deploy the Proof Submission Form (5 minutes)

The proof submission form is a single HTML file that posts data to the Apps Script URL from Part 2.

### 3.1 — Update the script URL in the form

1. Open `milestone2/forms/proof-submission.html` in any text editor
2. Find this line near the bottom:
   ```js
   const APPS_SCRIPT_URL = "https://script.google.com/macros/s/.../exec";
   ```
3. Replace the URL with your Web App URL from Step 2.5
4. Save the file

### 3.2 — Deploy to Netlify (recommended — free, instant)

1. Go to **https://app.netlify.com/drop**
2. Drag and drop the `milestone2/forms/` folder onto the page
3. Wait ~10 seconds — Netlify gives you a public URL like `https://random-name.netlify.app`
4. You can rename this in Netlify settings (e.g. `stat-token.netlify.app`)

Your form is now live and publicly accessible.

**Alternative — GitHub Pages:**
1. Create a GitHub repository
2. Upload `proof-submission.html`
3. Enable Pages under Settings → Pages → Source: main branch
4. URL format: `https://[username].github.io/[repo-name]/proof-submission.html`

---

## Part 4 — Test the Full Flow (5 minutes)

1. Open your hosted form URL
2. Fill in a test submission (use your own wallet and email)
3. Click **Submit Proof**
4. The form shows a success message with a reference number
5. Open your Google Sheet → **Proof Submissions** tab
6. The test submission should appear as a new row (within ~10 seconds)
7. Click any cell in that row to select it
8. Click **⚡ STAT Admin → Approve selected submission**
9. Check the **Distribution Log** and **Audit Log** tabs — both should update

If Step 6 fails (row doesn't appear), see the Troubleshooting Guide (`05-troubleshooting-guide.md`).

---

## Part 5 — Set Up the Admin Wallet (2 minutes)

The admin wallet is where STAT tokens are held for distribution to approved users.

1. Install **Phantom** wallet from **https://phantom.app**
2. Import the owner wallet using the seed phrase or private key provided in the Handover Package
3. Add the STAT token manually if it doesn't appear:
   - Click the **+** in the tokens list
   - Search by mint address: `CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB`
   - Click **Add**

---

## System Architecture Summary

```
User
  │
  ├── fills out form at stat-token.netlify.app
  │       │
  │       └── POST → Google Apps Script Web App
  │                       │
  │                       └── writes row to Google Sheet (Proof Submissions tab)
  │
Admin
  │
  ├── opens Google Sheet
  ├── selects row → clicks Approve or Reject (⚡ STAT Admin menu)
  ├── if Approved: manually sends STAT tokens via Phantom/Solflare
  └── logs TX signature in Distribution Log
```

---

## Key URLs and Addresses

| Item | Value |
|---|---|
| STAT Token Mint | `CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB` |
| Owner Wallet | `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| Solscan (token) | https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB |
| Streamflow (all streams) | https://app.streamflow.finance |
| Proof Submission Form | https://stat-token.netlify.app |
| Admin Tracker | https://docs.google.com/spreadsheets/d/1lCYBVoSPvDTjQm1-DUOvX7WHWLBUVaky__n3ME1CtzM/edit |
