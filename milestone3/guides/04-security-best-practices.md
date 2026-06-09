# STAT Token — Security Best Practices

**Audience:** Admin team and token owner  
**Purpose:** Protecting the STAT token, owner wallet, and distribution system from loss or fraud

---

## 1. Wallet Security (Owner Wallet)

The owner wallet (`2XfWwz94HGmzTTcjZopt1oBYTcaoEXGWpaVA9JDvzPUn`) holds mint authority and freeze authority over the STAT token. If this wallet is compromised, the attacker controls the token.

### Private key / seed phrase rules

- **Never share your seed phrase or private key with anyone** — no legitimate service will ever ask for it
- Store the seed phrase written on paper in a physically secure location (e.g. a safe or locked drawer)
- Do not store the seed phrase in cloud storage, email, notes apps, photos, or screenshots
- Do not type it into any website that is not your own wallet interface
- Keep a second physical copy in a separate location in case of fire or loss

### Wallet software

- Download Phantom only from **https://phantom.app** — verify the URL before installing
- Keep Phantom updated — updates often contain security patches
- Use a dedicated browser profile or device for admin wallet activity — do not use the same browser for general browsing
- Consider a hardware wallet (Ledger) for the owner wallet if large amounts of value are involved

### Session hygiene

- Lock Phantom after each admin session (click the lock icon)
- Never approve wallet connection requests from unknown sites
- If you receive a popup asking you to approve a transaction you did not initiate — reject it immediately

---

## 2. Google Sheets Tracker Security

### Access control

- The Google Sheets tracker should only be shared with admin team members
- In Google Sheets: click **Share** and set to **Restricted** (not "Anyone with the link can edit")
- Grant **Editor** access only to people who need to approve/reject submissions
- Never share the Apps Script editor access with untrusted parties — the script has write access to the sheet

### Apps Script Web App

- The Apps Script Web App is public (necessary for the form to post without a login)
- It only accepts POST requests with specific fields — it does not expose any read access to the sheet
- If you suspect the URL has been misused, deploy a new version: Apps Script → Deploy → Manage Deployments → Create new version

### Data handling

- The tracker stores user names, email addresses, and wallet addresses — treat this as personal data
- Do not export or share tracker data outside the admin team
- If a user requests deletion of their data, delete the relevant rows in all three tabs

---

## 3. Proof Submission Form Security

### Spam and abuse prevention

The form has no CAPTCHA by default. To reduce spam:
- Add hCaptcha or Cloudflare Turnstile to the form HTML (free tiers available)
- Review all submissions before approving — never auto-approve
- Check Solana addresses on Solscan before sending tokens

### Fake proof detection

Common fraud patterns to watch for:

| Type | What it looks like | How to verify |
|---|---|---|
| Fake order number | User makes up an order number | Check Shopify admin — search the order number |
| Deleted social post | Post was real but deleted after approval | Check before approving, not after |
| Same wallet, multiple accounts | Same wallet appearing in many submissions | Sort the Proof Submissions tab by wallet address periodically |
| Screenshot manipulation | Edited screenshot of an order | Cross-reference with actual Shopify records |
| Referral self-referral | User refers themselves with a second email | Check if referred email matches pattern of submitter |

### Rate limits (recommended)

Enforce these limits manually or with Apps Script logic:
- Maximum 1 social share per user per day
- Maximum 1 referral bonus per referred person (not per referrer)
- Cap total STAT earnable per user per month (business decision — set a number)

---

## 4. Vesting Stream Security

### What you can and cannot change

The 7 vesting streams on Streamflow are **immutable** — the amounts, schedules, and recipients cannot be changed after creation. This is by design; it gives all stakeholders certainty.

The only action available to the stream sender (deployer) is **cancellation** — which would return unvested tokens to the sender. This should only be done with explicit agreement from all parties.

### Monitoring

- Check Streamflow monthly: **https://app.streamflow.finance**
- Connect the owner wallet and view Outgoing streams
- Verify the stream statuses match expectations

### If a recipient wallet is compromised

If a recipient reports their wallet was hacked:
- Streamflow does not support redirecting an existing stream to a new address
- The recipient must contact Streamflow support directly
- Remaining vested tokens that have not been claimed may be at risk if the attacker drains the wallet before the recipient acts

---

## 5. Shopify Discount Code Security

### Code format

- Use non-guessable code names — avoid sequential patterns like `STAT-001`, `STAT-002`
- Preferred format: `STAT-[6-character-random]-[amount]` (e.g. `STAT-XK9TRW-100`)
- Generate random characters yourself or use Shopify's auto-generate feature

### Usage controls

Always set both limits when creating a code:
- **Limit to one use per customer** — ON
- **Total usage limit: 1** — ON
- **Expiry date** — always set (90 days recommended)

### Signs of discount code abuse

- A code used more than once (Shopify blocks this if set correctly, but audit periodically)
- Multiple redemption requests from the same wallet in a short period
- Redemption requests where the user's STAT balance is exactly the minimum to qualify — check the full on-chain history

---

## 6. Summary Security Checklist

### One-time setup

- [ ] Seed phrase stored physically in two separate secure locations
- [ ] Google Sheet access restricted to admin team only
- [ ] Apps Script Web App URL kept private (not published publicly)
- [ ] Admin wallet using a dedicated browser profile or device

### Ongoing (each approval cycle)

- [ ] Verify order numbers in Shopify before approving purchase proofs
- [ ] Check social post links are live before approving social share proofs
- [ ] Verify wallet address on Solscan before sending tokens
- [ ] Record TX signature after every send — no undocumented transfers

### Monthly

- [ ] Review Audit Log for anomalies
- [ ] Check Streamflow stream statuses
- [ ] Rotate Apps Script Web App deployment if any unauthorized access is suspected
- [ ] Review STAT distribution totals — flag any unexpected volumes
