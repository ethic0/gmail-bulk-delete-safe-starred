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

Clone the repo:

```bash
git clone https://github.com/ethic0/gmail-bulk-delete-safe-starred.git
cd gmail-bulk-delete-safe-starred/extension
```
