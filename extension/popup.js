document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start");
  const stopBtn = document.getElementById("stop");
  const statusEl = document.getElementById("status");
  const searchInput = document.getElementById("searchTerm");

  function setStatus(msg) {
    statusEl.textContent = msg || "";
  }

  async function getActiveGmailTab() {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });
    if (!tab || !tab.id || !tab.url || !tab.url.includes("mail.google.com")) {
      return null;
    }
    return tab;
  }

  startBtn.addEventListener("click", async () => {
    const termRaw = (searchInput.value || "").trim();
    if (!termRaw) {
      setStatus("Enter a sender/domain (e.g. linkedin.com).");
      return;
    }

    const tab = await getActiveGmailTab();
    if (!tab) {
      setStatus("Please open Gmail (mail.google.com) first.");
      return;
    }

    const message = {
      type: "START_DYNAMIC_DELETE",
      searchTerm: termRaw // e.g. "linkedin.com"
    };

    // Try sending first – if content script not injected yet, inject it
    chrome.tabs.sendMessage(tab.id, message, (response) => {
      if (chrome.runtime.lastError) {
        // Probably no content script yet -> inject it then resend
        chrome.scripting.executeScript(
          {
            target: { tabId: tab.id },
            files: ["content.js"]
          },
          () => {
            if (chrome.runtime.lastError) {
              console.error(chrome.runtime.lastError);
              setStatus("Failed to inject script. See console.");
              return;
            }
            chrome.tabs.sendMessage(tab.id, message);
            setStatus(
              `Started deleting emails from: ${termRaw} (query: from:${termRaw})`
            );
          }
        );
      } else {
        setStatus(
          `Started deleting emails from: ${termRaw} (query: from:${termRaw})`
        );
      }
    });
  });

  stopBtn.addEventListener("click", async () => {
    const tab = await getActiveGmailTab();
    if (!tab) {
      setStatus("No active Gmail tab.");
      return;
    }
    chrome.tabs.sendMessage(tab.id, { type: "STOP_DYNAMIC_DELETE" }, () => {
      setStatus("Stop signal sent.");
    });
  });
});
