# Milestone 2 — User Interfaces & Distribution System

## What's in this folder

```
milestone2/
├── guides/
│   ├── phantom-wallet-guide.md       ← Deliverable 1a
│   ├── solflare-wallet-guide.md      ← Deliverable 1b
│   ├── shopify-redemption-guide.md   ← Deliverable 5
│   └── qr-code-guide.md              ← Deliverable 6
├── tracker/
│   └── Code.gs                       ← Deliverable 2 & 4 (Google Apps Script)
├── forms/
│   └── proof-submission.html         ← Deliverable 3
└── README.md                         ← This file (setup instructions)
```

---

## Deliverables Status

| # | Deliverable | File | Status |
|---|---|---|---|
| 1a | Phantom wallet onboarding guide | guides/phantom-wallet-guide.md | ✅ |
| 1b | Solflare wallet onboarding guide | guides/solflare-wallet-guide.md | ✅ |
| 2 | Admin distribution tracker (Google Sheets) | tracker/Code.gs | ✅ |
| 3 | Proof submission web form | forms/proof-submission.html | ✅ |
| 4 | Admin review interface (approve/reject) | tracker/Code.gs | ✅ |
| 5 | Shopify redemption integration guide | guides/shopify-redemption-guide.md | ✅ |
| 6 | QR code generation documentation | guides/qr-code-guide.md | ✅ |

---

## Setup — Step by Step

Follow these steps in order. Takes about 20 minutes total.

---

### Step 1 — Create the Google Sheet (Deliverables 2 & 4)

1. Go to **https://sheets.google.com** and create a new blank spreadsheet
2. Name it: **STAT Token Admin Tracker**
3. Click **Extensions → Apps Script**
4. Delete all the default code in the editor
5. Open `tracker/Code.gs` from this folder and copy the entire contents
6. Paste it into the Apps Script editor
7. Click **Save** (floppy disk icon)
8. In the function dropdown (top toolbar), select **`setupSheets`**
9. Click **Run** ▶
10. Grant permissions when prompted (click "Review permissions" → choose your Google account → "Allow")
11. Three tabs will appear: **Distribution Log**, **Proof Submissions**, **Audit Log**
12. A custom **⚡ STAT Admin** menu will appear in the toolbar

**Customise before going live:**
- Open `Code.gs` in Apps Script
- Change `ADMIN_EMAIL` on line 16 to your actual email address
- Click Save

---

### Step 2 — Deploy the Apps Script as a Web App (Deliverable 3 backend)

This lets the HTML proof submission form POST data directly into your Google Sheet.

1. In the Apps Script editor, click **Deploy → New deployment**
2. Click the gear icon ⚙ next to "Type" → select **Web app**
3. Set:
   - **Description:** STAT Tracker API
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**
5. Copy the **Web App URL** — it looks like:
   ```
   https://script.google.com/macros/s/AKfycb.../exec
   ```
6. Keep this URL — you'll need it in the next step

---

### Step 3 — Configure the Proof Submission Form (Deliverable 3)

1. Open `forms/proof-submission.html` in a text editor
2. Find line 3 of the `<script>` section:
   ```js
   const APPS_SCRIPT_URL = "YOUR_APPS_SCRIPT_WEB_APP_URL_HERE";
   ```
3. Replace `YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with the URL from Step 2
4. Save the file

**Customise reward rates** (shown on the form):
- Find the `reward-banner` div in the HTML
- Update the STAT amounts and activity types to match your actual rates

---

### Step 4 — Host the Proof Submission Form

The form is a single HTML file — no server required.

**Option A: GitHub Pages (free, recommended)**
1. Create a free GitHub account at github.com
2. Create a new repository named `stat-token-public`
3. Upload `proof-submission.html` to the repository
4. Go to repository Settings → Pages → Source: **main branch**
5. Your form will be live at:
   ```
   https://[your-username].github.io/stat-token-public/proof-submission.html
   ```

**Option B: Netlify Drop (instant, no account needed)**
1. Go to **https://app.netlify.com/drop**
2. Drag and drop your `forms/` folder
3. Netlify gives you an instant public URL

**Option C: Share locally**
For testing, open the file directly in a browser: `File → Open → proof-submission.html`
Note: Form submission (POST to Apps Script) will only work when hosted at a public URL.

---

### Step 5 — Test the Full Flow

1. Open your hosted form URL in a browser
2. Fill in a test submission (use your own wallet address)
3. Submit the form
4. Open the Google Sheet → **Proof Submissions** tab
5. Verify the test submission appeared
6. Use the **⚡ STAT Admin** menu → **Approve selected submission**
7. Select the test row and click Approve
8. Check the **Distribution Log** and **Audit Log** tabs were updated

If all five checks pass, the system is working.

---

### Step 6 — Generate QR Codes

See `guides/qr-code-guide.md` for full instructions. Quick reference:

| What | URL to encode |
|---|---|
| Link to proof form | Your GitHub Pages / Netlify URL |
| Treasury wallet | `solana:2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| Token info page | `https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB` |

Use **https://www.qr-code-generator.com** to generate.

---

## Daily Admin Workflow

### Reviewing new proof submissions
1. Open Google Sheet → **Proof Submissions** tab
2. Blue rows = new/pending submissions
3. Click any cell in the row to select it
4. Use **⚡ STAT Admin → Approve** or **Reject**
5. Enter TX signature (after sending STAT) or leave blank for pending

### Sending STAT tokens to approved users
1. Open Phantom or Solflare (the admin wallet)
2. Send STAT tokens to the user's wallet address (from the tracker)
3. Copy the transaction signature from Phantom/Solflare
4. Paste it into the Distribution Log row (TX Signature column)
5. Update status to "Sent"

### Issuing Shopify discount codes
See `guides/shopify-redemption-guide.md` for full instructions.

---

## Important Addresses

| Item | Address |
|---|---|
| STAT Token Mint | `CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB` |
| Token Owner Wallet | `2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| Verify any wallet | https://solscan.io/account/[WALLET] |
| STAT token info | https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB |
