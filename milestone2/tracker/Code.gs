/**
 * STAT Token — Admin Distribution Tracker
 * Google Apps Script (copy this entire file into your Google Sheet's Script Editor)
 *
 * SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet
 * 2. Click Extensions → Apps Script
 * 3. Delete all existing code and paste this entire file
 * 4. Click Save (floppy disk icon)
 * 5. Run setupSheets() once to create all tabs and headers
 * 6. Deploy as Web App (see README) to receive proof form submissions
 */

// ─── CONFIGURATION ────────────────────────────────────────────────────────────
const CONFIG = {
  STAT_MINT: "CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB",
  SOLSCAN_URL: "https://solscan.io/account/",
  ADMIN_EMAIL: "admin@yourdomain.com",   // ← Change this to your email
  NOTIFY_ON_SUBMIT: true,                 // email admin when new proof arrives
};

// Sheet names
const SHEETS = {
  DISTRIBUTION: "Distribution Log",
  SUBMISSIONS:  "Proof Submissions",
  AUDIT:        "Audit Log",
};

// ─── ONE-TIME SETUP ────────────────────────────────────────────────────────────

/**
 * Run this ONCE after pasting the script to create all sheet tabs and headers.
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  _setupDistributionSheet(ss);
  _setupSubmissionsSheet(ss);
  _setupAuditSheet(ss);
  _createAdminMenu();

  SpreadsheetApp.getUi().alert(
    "✅ STAT Tracker setup complete!\n\n" +
    "Three tabs have been created:\n" +
    "• Distribution Log\n" +
    "• Proof Submissions\n" +
    "• Audit Log\n\n" +
    "Next: Deploy this script as a Web App to start receiving form submissions.\n" +
    "See the README for deployment instructions."
  );
}

function _setupDistributionSheet(ss) {
  let sheet = ss.getSheetByName(SHEETS.DISTRIBUTION);
  if (!sheet) sheet = ss.insertSheet(SHEETS.DISTRIBUTION);
  sheet.clearContents();

  const headers = [
    "ID", "Date Sent", "Recipient Name", "Wallet Address",
    "STAT Amount", "Reason / Category", "TX Signature",
    "Status", "Solscan Link", "Notes"
  ];
  _writeHeaders(sheet, headers, "#1a73e8");

  // Column widths
  sheet.setColumnWidth(1, 60);
  sheet.setColumnWidth(2, 120);
  sheet.setColumnWidth(3, 160);
  sheet.setColumnWidth(4, 300);
  sheet.setColumnWidth(5, 100);
  sheet.setColumnWidth(6, 160);
  sheet.setColumnWidth(7, 300);
  sheet.setColumnWidth(8, 100);
  sheet.setColumnWidth(9, 200);
  sheet.setColumnWidth(10, 200);
}

function _setupSubmissionsSheet(ss) {
  let sheet = ss.getSheetByName(SHEETS.SUBMISSIONS);
  if (!sheet) sheet = ss.insertSheet(SHEETS.SUBMISSIONS);
  sheet.clearContents();

  const headers = [
    "ID", "Submitted At", "Name", "Email", "Wallet Address",
    "Proof Type", "Proof Detail", "STAT Requested",
    "Status", "Reviewed By", "Reviewed At", "Notes"
  ];
  _writeHeaders(sheet, headers, "#0f9d58");

  sheet.setColumnWidth(1, 60);
  sheet.setColumnWidth(2, 140);
  sheet.setColumnWidth(3, 140);
  sheet.setColumnWidth(4, 200);
  sheet.setColumnWidth(5, 300);
  sheet.setColumnWidth(6, 140);
  sheet.setColumnWidth(7, 260);
  sheet.setColumnWidth(8, 120);
  sheet.setColumnWidth(9, 100);
  sheet.setColumnWidth(10, 140);
  sheet.setColumnWidth(11, 140);
  sheet.setColumnWidth(12, 200);
}

function _setupAuditSheet(ss) {
  let sheet = ss.getSheetByName(SHEETS.AUDIT);
  if (!sheet) sheet = ss.insertSheet(SHEETS.AUDIT);
  sheet.clearContents();

  const headers = [
    "Timestamp", "Action", "Submission ID", "Admin",
    "Wallet Address", "STAT Amount", "Details"
  ];
  _writeHeaders(sheet, headers, "#e53935");

  sheet.setColumnWidth(1, 160);
  sheet.setColumnWidth(2, 100);
  sheet.setColumnWidth(3, 80);
  sheet.setColumnWidth(4, 160);
  sheet.setColumnWidth(5, 300);
  sheet.setColumnWidth(6, 100);
  sheet.setColumnWidth(7, 300);
}

function _writeHeaders(sheet, headers, color) {
  const range = sheet.getRange(1, 1, 1, headers.length);
  range.setValues([headers]);
  range.setBackground(color);
  range.setFontColor("#ffffff");
  range.setFontWeight("bold");
  range.setFontSize(11);
  sheet.setFrozenRows(1);
}

// ─── ADMIN MENU ───────────────────────────────────────────────────────────────

/**
 * Creates the custom "STAT Admin" menu in the spreadsheet toolbar.
 * Runs automatically when the sheet is opened.
 */
function onOpen() {
  _createAdminMenu();
}

function _createAdminMenu() {
  SpreadsheetApp.getUi()
    .createMenu("⚡ STAT Admin")
    .addItem("✅ Approve selected submission", "approveSelected")
    .addItem("❌ Reject selected submission", "rejectSelected")
    .addSeparator()
    .addItem("📋 Log manual distribution", "logManualDistribution")
    .addItem("🔍 View wallet on Solscan", "openWalletOnSolscan")
    .addSeparator()
    .addItem("📊 Show summary stats", "showStats")
    .addItem("🔧 Re-run setup", "setupSheets")
    .addToUi();
}

// ─── APPROVE / REJECT ─────────────────────────────────────────────────────────

/**
 * Approves the submission row currently selected by the admin.
 * Updates status, logs to Audit Log, and logs to Distribution Log.
 */
function approveSelected() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.SUBMISSIONS);
  const activeSheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  if (activeSheet.getName() !== SHEETS.SUBMISSIONS) {
    SpreadsheetApp.getUi().alert("⚠️ Please select a row in the \"Proof Submissions\" tab first.");
    return;
  }

  const row = sheet.getActiveCell().getRow();
  if (row <= 1) {
    SpreadsheetApp.getUi().alert("⚠️ Please select a data row (not the header).");
    return;
  }

  const data = sheet.getRange(row, 1, 1, 12).getValues()[0];
  const [id, submittedAt, name, email, wallet, proofType, proofDetail, statRequested, status] = data;

  if (status === "Approved") {
    SpreadsheetApp.getUi().alert("This submission is already Approved.");
    return;
  }
  if (status === "Rejected") {
    const confirm = SpreadsheetApp.getUi().alert(
      "This submission was previously Rejected. Approve it anyway?",
      SpreadsheetApp.getUi().ButtonSet.YES_NO
    );
    if (confirm !== SpreadsheetApp.getUi().Button.YES) return;
  }

  const ui = SpreadsheetApp.getUi();
  const txResponse = ui.prompt(
    "Approve Submission #" + id,
    "Enter the Solana TX signature after sending STAT tokens (or leave blank to approve without sending yet):",
    ui.ButtonSet.OK_CANCEL
  );
  if (txResponse.getSelectedButton() !== ui.Button.OK) return;
  const txSig = txResponse.getResponseText().trim();

  const admin = Session.getActiveUser().getEmail();
  const now = new Date();

  // Update submissions row
  sheet.getRange(row, 9).setValue("Approved").setBackground("#c8e6c9");
  sheet.getRange(row, 10).setValue(admin);
  sheet.getRange(row, 11).setValue(now);

  // Log to distribution
  _addDistributionEntry(name, wallet, statRequested, proofType, txSig);

  // Log to audit
  _addAuditEntry("APPROVE", id, admin, wallet, statRequested,
    `Proof type: ${proofType} | TX: ${txSig || "pending"}`);

  ui.alert(`✅ Submission #${id} approved for ${name}.\nSTAT amount: ${statRequested}`);
}

/**
 * Rejects the currently selected submission row.
 */
function rejectSelected() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.SUBMISSIONS);
  const activeSheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  if (activeSheet.getName() !== SHEETS.SUBMISSIONS) {
    SpreadsheetApp.getUi().alert("⚠️ Please select a row in the \"Proof Submissions\" tab first.");
    return;
  }

  const row = sheet.getActiveCell().getRow();
  if (row <= 1) {
    SpreadsheetApp.getUi().alert("⚠️ Please select a data row (not the header).");
    return;
  }

  const data = sheet.getRange(row, 1, 1, 12).getValues()[0];
  const [id, , name, , wallet, , , statRequested, status] = data;

  if (status === "Rejected") {
    SpreadsheetApp.getUi().alert("This submission is already Rejected.");
    return;
  }

  const ui = SpreadsheetApp.getUi();
  const reasonResponse = ui.prompt(
    "Reject Submission #" + id,
    "Enter reason for rejection (shown in audit log):",
    ui.ButtonSet.OK_CANCEL
  );
  if (reasonResponse.getSelectedButton() !== ui.Button.OK) return;
  const reason = reasonResponse.getResponseText().trim() || "No reason given";

  const admin = Session.getActiveUser().getEmail();
  const now = new Date();

  sheet.getRange(row, 9).setValue("Rejected").setBackground("#ffcdd2");
  sheet.getRange(row, 10).setValue(admin);
  sheet.getRange(row, 11).setValue(now);
  sheet.getRange(row, 12).setValue("Rejected: " + reason);

  _addAuditEntry("REJECT", id, admin, wallet, statRequested, "Reason: " + reason);

  ui.alert(`❌ Submission #${id} rejected.\nReason: ${reason}`);
}

// ─── DISTRIBUTION LOG ─────────────────────────────────────────────────────────

function _addDistributionEntry(name, wallet, amount, reason, txSig) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEETS.DISTRIBUTION);
  const lastRow = sheet.getLastRow();
  const id = lastRow; // row 1 = header, so id = lastRow
  const solscanLink = CONFIG.SOLSCAN_URL + wallet;

  sheet.appendRow([
    id, new Date(), name, wallet, amount, reason,
    txSig || "pending", txSig ? "Sent" : "Approved – pending TX",
    solscanLink, ""
  ]);
  // Colour the status cell
  const statusCell = sheet.getRange(sheet.getLastRow(), 8);
  statusCell.setBackground(txSig ? "#c8e6c9" : "#fff9c4");
}

/**
 * Manually log a distribution that was sent outside the proof system.
 */
function logManualDistribution() {
  const ui = SpreadsheetApp.getUi();

  const name    = ui.prompt("Manual Distribution", "Recipient name:", ui.ButtonSet.OK_CANCEL);
  if (name.getSelectedButton() !== ui.Button.OK) return;
  const wallet  = ui.prompt("Manual Distribution", "Wallet address:", ui.ButtonSet.OK_CANCEL);
  if (wallet.getSelectedButton() !== ui.Button.OK) return;
  const amount  = ui.prompt("Manual Distribution", "STAT amount:", ui.ButtonSet.OK_CANCEL);
  if (amount.getSelectedButton() !== ui.Button.OK) return;
  const reason  = ui.prompt("Manual Distribution", "Reason / category:", ui.ButtonSet.OK_CANCEL);
  if (reason.getSelectedButton() !== ui.Button.OK) return;
  const txSig   = ui.prompt("Manual Distribution", "TX signature (leave blank if pending):", ui.ButtonSet.OK_CANCEL);
  if (txSig.getSelectedButton() !== ui.Button.OK) return;

  _addDistributionEntry(
    name.getResponseText(), wallet.getResponseText(),
    Number(amount.getResponseText()), reason.getResponseText(),
    txSig.getResponseText()
  );

  const admin = Session.getActiveUser().getEmail();
  _addAuditEntry("MANUAL", "–", admin, wallet.getResponseText(),
    amount.getResponseText(), "Manual entry: " + reason.getResponseText());

  ui.alert("✅ Distribution logged successfully.");
}

// ─── AUDIT LOG ────────────────────────────────────────────────────────────────

function _addAuditEntry(action, submissionId, admin, wallet, amount, details) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEETS.AUDIT);
  sheet.appendRow([new Date(), action, submissionId, admin, wallet, amount, details]);

  const row = sheet.getLastRow();
  const bgColors = { APPROVE: "#c8e6c9", REJECT: "#ffcdd2", MANUAL: "#fff9c4", SUBMIT: "#e3f2fd" };
  sheet.getRange(row, 1, 1, 7).setBackground(bgColors[action] || "#ffffff");
}

// ─── SOLSCAN HELPER ───────────────────────────────────────────────────────────

function openWalletOnSolscan() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const row = sheet.getActiveCell().getRow();
  if (row <= 1) { SpreadsheetApp.getUi().alert("Select a data row first."); return; }

  // Try column 4 (Submissions wallet col) or column 4 (Distribution wallet col)
  const wallet = sheet.getRange(row, 4).getValue() || sheet.getRange(row, 5).getValue();
  if (!wallet) { SpreadsheetApp.getUi().alert("No wallet address found in selected row."); return; }

  const url = CONFIG.SOLSCAN_URL + wallet;
  SpreadsheetApp.getUi().alert("Open this URL in your browser:\n\n" + url);
}

// ─── STATS ────────────────────────────────────────────────────────────────────

function showStats() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dist = ss.getSheetByName(SHEETS.DISTRIBUTION);
  const subs = ss.getSheetByName(SHEETS.SUBMISSIONS);

  const distData = dist.getDataRange().getValues().slice(1);
  const subsData = subs.getDataRange().getValues().slice(1);

  const totalSent    = distData.filter(r => r[7] === "Sent").reduce((s, r) => s + Number(r[4]), 0);
  const totalPending = distData.filter(r => r[7] !== "Sent").reduce((s, r) => s + Number(r[4]), 0);
  const approved = subsData.filter(r => r[8] === "Approved").length;
  const rejected = subsData.filter(r => r[8] === "Rejected").length;
  const pending  = subsData.filter(r => !r[8] || r[8] === "Pending").length;

  SpreadsheetApp.getUi().alert(
    "📊 STAT Distribution Summary\n\n" +
    `Total STAT sent:          ${totalSent.toLocaleString()}\n` +
    `Total STAT pending TX:    ${totalPending.toLocaleString()}\n\n` +
    `Proof submissions:\n` +
    `  • Pending review:  ${pending}\n` +
    `  • Approved:        ${approved}\n` +
    `  • Rejected:        ${rejected}`
  );
}

// ─── WEB APP — RECEIVE FORM SUBMISSIONS ───────────────────────────────────────

/**
 * Handles POST requests from the HTML proof submission form.
 * Deploy this script as a Web App:
 *   Execute as: Me | Who has access: Anyone
 * The Web App URL must end with /exec (NOT the googleusercontent.com/macros/echo URL).
 * Correct format: https://script.google.com/macros/s/[ID]/exec
 */
function doPost(e) {
  try {
    // The form sends JSON as text/plain (required for no-cors browser requests).
    // e.postData.contents holds the raw JSON string regardless of content type.
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);
    _recordSubmission(data);
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    // Log to Apps Script execution log for debugging (View → Executions)
    console.error("doPost error:", err.message, err.stack);
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handles GET requests — useful to verify the Web App URL is correct.
 * Open the /exec URL in a browser: you should see { status: "running" }.
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "STAT Tracker Web App is running" }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * TEST FUNCTION — run this manually from the Apps Script editor to verify
 * that form submissions write to the sheet correctly, without needing the HTML form.
 * Select this function in the dropdown and click Run ▶
 */
function testSubmission() {
  const fakeData = {
    name:          "Test User",
    email:         "test@example.com",
    wallet:        "9KVKS4Wusw9m7drbc7KESJoJyiycVcp8waAxH8FKsNUg",
    proofType:     "Shopify Purchase",
    proofDetail:   "Order #TEST-001 — test submission from Apps Script",
    statRequested: 100,
    orderRef:      "TEST-001",
  };
  _recordSubmission(fakeData);
  SpreadsheetApp.getUi().alert(
    "✅ Test submission written!\n\nCheck the Proof Submissions tab — a row should have appeared."
  );
}

function _recordSubmission(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEETS.SUBMISSIONS);
  const id = sheet.getLastRow(); // header = row 1, so id starts at 1

  sheet.appendRow([
    id,
    new Date(),
    data.name        || "",
    data.email       || "",
    data.wallet      || "",
    data.proofType   || "",
    data.proofDetail || "",
    Number(data.statRequested) || 0,
    "Pending",
    "", "", ""
  ]);

  // Highlight pending row
  sheet.getRange(sheet.getLastRow(), 1, 1, 12).setBackground("#e3f2fd");

  _addAuditEntry("SUBMIT", id, data.email || "anonymous", data.wallet || "", data.statRequested || 0,
    `New submission: ${data.proofType} | ${data.proofDetail}`);

  if (CONFIG.NOTIFY_ON_SUBMIT) {
    try {
      MailApp.sendEmail({
        to: CONFIG.ADMIN_EMAIL,
        subject: `[STAT] New proof submission #${id} from ${data.name}`,
        body:
          `New proof submission received.\n\n` +
          `ID:           #${id}\n` +
          `Name:         ${data.name}\n` +
          `Email:        ${data.email}\n` +
          `Wallet:       ${data.wallet}\n` +
          `Proof type:   ${data.proofType}\n` +
          `Detail:       ${data.proofDetail}\n` +
          `STAT req:     ${data.statRequested}\n\n` +
          `Open tracker: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}`
      });
    } catch (mailErr) {
      // Non-fatal — email failed but submission was recorded
    }
  }
}
