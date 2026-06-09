# QR Code Generation Guide — STAT Token

**For:** Admin team  
**Purpose:** Generate QR codes for wallet addresses, payment requests, and redemption links

---

## Why QR Codes?

QR codes make it easy for users to:
- Scan and instantly open their Phantom/Solflare wallet to the correct address
- Make Solana Pay payment requests (amount + memo pre-filled)
- Access the proof submission form from a poster, flyer, or in-store display
- Receive STAT tokens at events or physical locations without typing long addresses

---

## Type 1 — Wallet Address QR Code

A simple QR code that encodes your Solana wallet address. Scanning it copies the address or opens it in a compatible wallet app.

### Generate it

**Option A — Online (instant, no account needed):**
1. Go to **https://www.qr-code-generator.com** or **https://qr.io**
2. Select **"Text"** or **"URL"** type
3. Paste the wallet address:
   ```
   9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg
   ```
   *(Replace with the actual recipient or treasury wallet address)*
4. Click **Generate**
5. Download as **PNG** (300 DPI for print) or **SVG** (for web)

**Option B — Solana naming standard (opens in Phantom/Solflare automatically):**
Prefix the address with `solana:` so mobile wallets recognise it:
```
solana:9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg
```
Encode this string as a QR code using any generator above.

### When to use
- Printed materials where users send tokens TO you
- Event check-ins where you want to receive STAT tokens from attendees
- Display your wallet address for donations or purchases

---

## Type 2 — Solana Pay QR Code (Amount Pre-filled)

Solana Pay QR codes open directly in Phantom or Solflare with the recipient, amount, and memo pre-filled. The user just taps **Confirm** — no typing required.

### URL Format

```
solana:<RECIPIENT_ADDRESS>?amount=<AMOUNT>&spl-token=<MINT>&label=<LABEL>&memo=<MEMO>
```

### STAT Token Example

A QR code that requests 100 STAT tokens from the user (for a purchase, for example):

```
solana:9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg?amount=100&spl-token=CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB&label=STAT%20Redemption&memo=Order%231234
```

| Parameter | Value | Description |
|---|---|---|
| `solana:` | `9KVKS4...` | Your receiving wallet address |
| `amount` | `100` | Number of STAT tokens |
| `spl-token` | `CvzpbtGT...` | STAT token mint address |
| `label` | `STAT Redemption` | Shown to user in their wallet |
| `memo` | `Order#1234` | Reference memo attached to transaction |

### Generate it

1. Build your Solana Pay URL using the format above
2. Go to **https://www.qr-code-generator.com**
3. Select **"URL"** type
4. Paste your full Solana Pay URL
5. Generate and download

### When to use
- In-store displays where customers pay in STAT
- Event ticket redemptions
- STAT token burn / redemption requests

---

## Type 3 — Proof Submission Form QR Code

A QR code that links directly to the proof submission web form. Scan to open the form on mobile.

### Generate it

1. Get your proof submission form URL (after hosting it — see milestone2/README.md)
2. Go to **https://www.qr-code-generator.com**
3. Select **"URL"** type
4. Paste your form URL:
   ```
   https://your-username.github.io/stat-token/proof-submission.html
   ```
5. Generate and download

### When to use
- Flyers and printed marketing materials
- In-store signage ("Earn STAT tokens — scan here")
- Email newsletters

---

## Type 4 — Shopify Store / Redemption Page QR Code

Link directly to your Shopify store or a specific product page.

### Generate it

1. Go to **https://www.qr-code-generator.com**
2. Select **"URL"** type
3. Paste your Shopify store URL:
   ```
   https://your-store.myshopify.com
   ```
4. Generate and download

---

## QR Code Design Tips

| Tip | Why it matters |
|---|---|
| Download SVG or high-res PNG (300+ DPI) | Looks sharp on print — pixelated QR codes fail to scan |
| Add a logo in the center | Brand recognition — most generators support this |
| Add a short label below the code | "Scan to earn STAT" — users know what to expect |
| Test before printing | Always scan with Phantom and a standard QR reader before mass printing |
| Use high contrast (dark code on white) | Low-contrast QR codes frequently fail to scan |
| Minimum print size: 2cm × 2cm | Smaller QR codes are hard to scan reliably |

---

## Recommended Free Tools

| Tool | Best for | URL |
|---|---|---|
| qr-code-generator.com | Quick static QR codes | https://www.qr-code-generator.com |
| qr.io | Logo QR codes | https://qr.io |
| Solana Pay JS SDK | Programmatic generation | https://github.com/solana-labs/solana-pay |
| qrcode.js (npm) | In-app generation | `npm install qrcode` |

---

## Generating QR Codes Programmatically (for developers)

If you need to generate QR codes in bulk or dynamically (e.g. unique QR per user), use the `qrcode` npm package:

```js
import QRCode from "qrcode";

const walletAddress = "9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg";
const solanaPayUrl   = `solana:${walletAddress}?amount=100&spl-token=CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB&label=STAT%20Redemption`;

// Generate as PNG file
await QRCode.toFile("stat-redemption-qr.png", solanaPayUrl, {
  width: 512,
  margin: 2,
  color: { dark: "#000000", light: "#ffffff" }
});

// Generate as Data URL (for embedding in HTML/email)
const dataUrl = await QRCode.toDataURL(solanaPayUrl);
```

Install with: `npm install qrcode`

---

## Quick Reference — QR Codes for This Project

| QR Code | URL / Value to encode |
|---|---|
| Treasury wallet | `solana:2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn` |
| STAT mint address | `https://solscan.io/token/CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB` |
| Proof submission form | `https://[your-hosting-url]/proof-submission.html` |
| Shopify store | `https://[your-store].myshopify.com` |
