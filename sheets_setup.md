# Google Sheets Integration Setup

Follow these steps to connect your portfolio's contact form to your Google Sheet:

## 1. Prepare your Google Sheet
1. Open your Google Sheet: [Link](https://docs.google.com/spreadsheets/d/1cqFqoX5qXcnW76DextrpnvzxMPYqIhgPcTg48_zyYQk/edit)
2. Ensure you have the following column headers in the first row:
   - **Timestamp**
   - **Name**
   - **Email**
   - **Company**
   - **Looking For**
   - **Message**

## 2. Add the Apps Script
1. In your Google Sheet, go to **Extensions** > **Apps Script**.
2. Delete any existing code and paste the following snippet:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    var row = [
      data.timestamp || new Date(),
      data.name || "N/A",
      data.email || "N/A",
      data.company || "",
      data.lookingFor || "General Inquiry",
      data.message || "No message provided"
    ];
    
    sheet.appendRow(row);
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## 3. Deploy as a Web App
1. Click the **Deploy** button at the top right and select **New deployment**.
2. Select **Web app** as the type.
3. Set **Description** to "Portfolio Contact Form".
4. Set **Execute as** to "Me (your email)".
5. Set **Who has access** to **Anyone**. (This is necessary for the backend to send data).
6. Click **Deploy**.
7. Copy the **Web app URL** provided.

## 4. Connect to Backend
1. Open `d:\Jishnu G L Port\backend\.env` in your editor.
2. Paste the URL you just copied into the `GOOGLE_SHEETS_WEBHOOK_URL` field:
   `GOOGLE_SHEETS_WEBHOOK_URL=YOUR_COPIED_URL_HERE`
3. Restart your backend server.

---
**Note:** Your data will now be saved in three places simultaneously:
1. Google Sheets (Real-time updates)
2. `contacts.csv` (Local backup)
3. MongoDB (Database record, if connected)
