# Bulk Delete Gmail Emails — Keep Starred Safe

🚀 A simple and privacy-friendly Chrome extension that lets you **bulk delete Gmail emails by sender**
while **automatically skipping starred messages** to protect important mail.

---

### ✨ Features

✔ Bulk delete emails from any sender (domain or full email)  
✔ Automatically detects & skips **starred** messages  
✔ Works directly inside Gmail — no permissions beyond Gmail page access  
✔ No backend — **your data never leaves your browser**  
✔ One-click cleanup for newsletters & notifications  
✔ Minimal UI + fast operation

---

### 🔧 How It Works

1. Install the extension in Chrome
2. Open **Gmail** (`https://mail.google.com`)
3. Click the extension icon to open the popup
4. Enter a sender like:
   - `linkedin.com`
   - `facebookmail.com`
   - `noreply@…`
5. Click **Start deleting**
6. Watch cleanup happen 😄
   - Non-starred messages matching that sender get deleted
   - Starred ones stay safely in your inbox

---

### 📌 Permissions

| Permission  | Why it's needed                                   |
| ----------- | ------------------------------------------------- |
| `activeTab` | To automate actions inside your current Gmail tab |
| `scripting` | To run the Gmail UI automation script             |

➡️ **No data is ever transmitted anywhere** — everything stays inside your browser.

---

### 🔐 Privacy

This extension:

- ❌ Does _not_ collect or store personal data
- ❌ Does _not_ use analytics or tracking
- ❌ Does _not_ send email content anywhere
- ✔ Only interacts with Gmail interface locally

All operations happen directly on Gmail pages you open yourself.

---

### 🛠 Development

#### Clone the repo:

```bash
git clone https://github.com/ethic0/gmail-bulk-delete-safe-starred.git
cd gmail-bulk-delete-safe-starred/extension
```

### 🛠 Run Locally (Development Setup)

Load extension into Chrome:

Open Chrome → chrome://extensions/

Enable Developer mode (top-right toggle)

Click Load unpacked

Select the extension/ folder from this project

### 📌 After modifying any code:

Go back to chrome://extensions/ → click Reload

Refresh your Gmail tab window

### 🔍 Debugging

To see logs and automation status:

Open Gmail tab

```bash
Windows/Linux: Ctrl + Shift + J
Mac: Cmd + Option + J
```

Open Developer Console:

You should see something like this:

```csharp
[GmailCleaner] Starting deletion loop...
[GmailCleaner] Selection applied...
```

### ⭐ Testing Star Protection

Star a few emails from the target sender

Run the extension

Confirm starred messages remain untouched while only unstarred emails are deleted 👍

### 🔧 How It Works

Install extension

Go to Gmail → https://mail.google.com

Enter a sender like:

linkedin.com

amazon.in

noreply@example.com

Click Start deleting

Extension automatically:

Searches using from:<sender>

Selects only non-starred messages

Deletes them in loops

Stops when nothing left to clean

➡️ The extension never asks for Gmail API access — it only automates clicks inside Gmail’s UI.

### 🔐 Privacy

Your inbox data remains 100% on your device:

❌ No data collection

❌ No tracking

❌ No analytics

❌ No external requests

✔ Local-only browser automation

### ⚠️ Notes & Limitations

Works only on Desktop Chrome

Gmail layout must be table-style inbox

Gmail UI changes can impact selectors (report via Issues)

### 💡 Roadmap

Option: Delete starred messages too

Multi-sender cleanup

Pause / Resume automation

Dark theme icons

Browser support expansion (Brave, Edge)

### PRs welcome! 💙

🧑‍💻 Author

ethic0
🇮🇳 India

If you find this useful, please ⭐ the repo!
