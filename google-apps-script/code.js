// ============================================================
// Smart Task Manager - Google Apps Script
// ============================================================
// HOW TO USE:
// 1. Open Google Sheets → Extensions → Apps Script
// 2. Paste this entire code
// 3. Deploy → New Deployment → Web App
//    - Execute as: Me
//    - Who has access: Anyone
// 4. Copy the Web App URL into FeedbackForm.jsx
// ============================================================

const SHEET_NAME = "Feedback";
const NOTIFY_EMAIL = "sanakhan272006@gmail.com"; // <-- Change this to your email

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    saveToSheet(data);
    sendConfirmationEmail(data);
    return ContentService.createTextOutput(
      JSON.stringify({ status: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Smart Task Manager API is running.");
}

function saveToSheet(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  // Create sheet with headers if it doesn't exist
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Timestamp", "Name", "Email", "Rating", "Message"]);
    sheet.getRange(1, 1, 1, 5).setFontWeight("bold").setBackground("#1a1a1a").setFontColor("#00ff88");
  }

  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name,
    data.email,
    data.rating,
    data.message,
  ]);
}

function sendConfirmationEmail(data) {
  // Send confirmation to the user
  const userSubject = "✅ Thanks for your feedback – Smart Task Manager";
  const userBody = `Hi ${data.name},

Thanks for submitting your feedback! We've received your message and will get back to you soon.

Your submission:
━━━━━━━━━━━━━━━━━━━━━
Rating: ${"★".repeat(data.rating)}${"☆".repeat(5 - data.rating)}
Message: ${data.message}
━━━━━━━━━━━━━━━━━━━━━

Best regards,
Smart Task Manager Team`;

  MailApp.sendEmail(data.email, userSubject, userBody);

  // Send notification to admin
  const adminSubject = `📬 New Feedback from ${data.name} – Rating: ${data.rating}/5`;
  const adminBody = `New feedback received!\n\nName: ${data.name}\nEmail: ${data.email}\nRating: ${data.rating}/5\nMessage: ${data.message}\nTimestamp: ${data.timestamp}`;

  MailApp.sendEmail(NOTIFY_EMAIL, adminSubject, adminBody);
}