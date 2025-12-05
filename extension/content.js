let bulkDeleteRunning = false;
let currentSearchQuery = "from:linkedin.com"; // default

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clickWithMouseEvents(el) {
  if (!el) return;
  const opts = {
    bubbles: true,
    cancelable: true,
    buttons: 1
  };
  el.dispatchEvent(new MouseEvent("mousedown", opts));
  el.dispatchEvent(new MouseEvent("mouseup", opts));
  el.dispatchEvent(new MouseEvent("click", opts));
}

// Build the full query: prepend "from:" if missing
function buildSearchQuery(termRaw) {
  const t = (termRaw || "").trim();
  if (!t) return "from:linkedin.com";
  if (/^from:/i.test(t)) {
    return t; // user already provided full query
  }
  return "from:" + t;
}

// ----- SEARCH -----
async function ensureSearchQuery() {
  const searchInput = document.querySelector('input[aria-label="Search mail"]');
  if (!searchInput) {
    console.warn("Search input not found.");
    return false;
  }

  const desiredQuery = currentSearchQuery;
  console.log("[BulkDeleter] Using search query:", desiredQuery);

  function pressEnter(target) {
    const eventInit = {
      key: "Enter",
      code: "Enter",
      keyCode: 13,
      which: 13,
      bubbles: true,
      cancelable: true
    };
    target.dispatchEvent(new KeyboardEvent("keydown", eventInit));
    target.dispatchEvent(new KeyboardEvent("keypress", eventInit));
    target.dispatchEvent(new KeyboardEvent("keyup", eventInit));
  }

  // Set the query
  searchInput.focus();
  searchInput.value = desiredQuery;
  searchInput.dispatchEvent(new Event("input", { bubbles: true }));
  searchInput.dispatchEvent(new Event("change", { bubbles: true }));

  // Hit Enter
  pressEnter(searchInput);

  // Also try clicking search icon if available (magnifying glass)
  const searchButton =
    document.querySelector('button[aria-label="Search mail"]') ||
    document.querySelector('button[aria-label="Search Mail"]') ||
    document.querySelector('div[aria-label="Search mail"]') ||
    document.querySelector('div[aria-label="Search Mail"]');
  if (searchButton) {
    clickWithMouseEvents(searchButton);
  }

  return true;
}

// ----- HELPERS -----
function getVisibleElement(selector) {
  const els = Array.from(document.querySelectorAll(selector));
  return els.find((el) => el.offsetParent !== null);
}

function getThreadRowsCount() {
  const rows = document.querySelectorAll("tr.zA");
  return rows.length;
}

/**
 * Selects ONLY non-starred rows on the current page.
 * Returns the number of rows that were actually selected.
 *
 * Row structure (from your example):
 * <tr class="zA ...">
 *   ...
 *   <td class="apU xY">
 *     <span class="T-KT T-KT-Jp" aria-label="Starred" ...>...</span>
 *   </td>
 *   ...
 *   <td class="oZ-x3 xY">
 *     <div class="oZ-jc T-Jo ..." role="checkbox" aria-checked="false">...</div>
 *   </td>
 *   ...
 * </tr>
 */
function selectNonStarredRows() {
  const rows = Array.from(document.querySelectorAll("tr.zA"));
  let selectedCount = 0;

  rows.forEach((row) => {
    // Does this row have a starred indicator?
    const starSpan = row.querySelector(
      'td.apU span[aria-label="Starred"], td.apU span[aria-label="Star"]'
    );
    if (starSpan) {
      // Skip starred
      return;
    }

    // Find the row's checkbox
    const checkbox = row.querySelector('td.oZ-x3 div[role="checkbox"]');
    if (!checkbox) return;

    const isChecked = checkbox.getAttribute("aria-checked") === "true";
    if (!isChecked) {
      clickWithMouseEvents(checkbox);
      selectedCount++;
    }
  });

  console.log("[BulkDeleter] Selected non-starred rows:", selectedCount);
  return selectedCount;
}

// ----- DELETE BUTTON -----
function clickDeleteButton() {
  const selectors = [
    'div[gh="mtb"] div.T-I[role="button"][data-tooltip="Delete"]',
    'div[gh="mtb"] div.T-I[role="button"][aria-label="Delete"]',
    'div.T-I[role="button"][data-tooltip="Delete"]',
    'div.T-I[role="button"][aria-label="Delete"]'
  ];

  for (const sel of selectors) {
    const btn = getVisibleElement(sel);
    if (btn) {
      console.log("[BulkDeleter] Clicking delete via selector:", sel);
      clickWithMouseEvents(btn);
      return true;
    }
  }

  console.warn("Delete button not found.");
  return false;
}

// ----- WAIT FOR RESULTS -----
async function waitForSearchResults(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const rowsCount = getThreadRowsCount();
    const noResultsText = Array.from(
      document.querySelectorAll("span, td, div")
    ).some((el) => {
      const t = el.innerText;
      return t && t.trim() === "No messages matched your search.";
    });
    if (rowsCount > 0 || noResultsText) return true;
    await sleep(500);
  }
  console.warn("Timeout waiting for search results.");
  return false;
}

// ----- MAIN LOOP (runs until no emails or only starred left, or stopped) -----
async function processBulkDeletionLoop() {
  bulkDeleteRunning = true;
  console.log(
    "[BulkDeleter] Starting deletion loop with query:",
    currentSearchQuery
  );

  const ok = await ensureSearchQuery();
  if (!ok) {
    console.warn("[BulkDeleter] Could not trigger search.");
    bulkDeleteRunning = false;
    return;
  }

  await sleep(2000);
  await waitForSearchResults();

  while (bulkDeleteRunning) {
    const rowsCount = getThreadRowsCount();
    const noResultsText = Array.from(
      document.querySelectorAll("span, td, div")
    ).some((el) => {
      const t = el.innerText;
      return t && t.trim() === "No messages matched your search.";
    });

    if (rowsCount === 0 && noResultsText) {
      console.log("[BulkDeleter] No more matching messages. Done.");
      bulkDeleteRunning = false;
      return;
    }

    if (rowsCount === 0 && !noResultsText) {
      console.log("[BulkDeleter] No rows yet, waiting...");
      await sleep(1500);
      continue;
    }

    console.log(`[BulkDeleter] New round, rows on page: ${rowsCount}`);

    // ✅ Only select non-starred rows
    const selectedCount = selectNonStarredRows();

    if (selectedCount === 0) {
      // There are messages, but all appear to be starred (or nothing selectable)
      console.log(
        "[BulkDeleter] No non-starred messages to delete on this page. Stopping to avoid deleting starred emails."
      );
      bulkDeleteRunning = false;
      return;
    }

    await sleep(700);

    const deleteClicked = clickDeleteButton();
    if (!deleteClicked) {
      console.warn("[BulkDeleter] Could not click delete. Stopping.");
      bulkDeleteRunning = false;
      return;
    }

    console.log(
      "[BulkDeleter] Delete clicked for non-starred messages. Waiting for Gmail to process..."
    );
    await sleep(4000);
    await waitForSearchResults();
  }

  console.log("[BulkDeleter] Stopped by user.");
}

// ----- MESSAGE HANDLER -----
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (
    message.type === "START_DYNAMIC_DELETE" ||
    message.type === "START_LINKEDIN_DELETE"
  ) {
    const raw = message.searchTerm || "linkedin.com";
    currentSearchQuery = buildSearchQuery(raw);
    console.log(
      "[BulkDeleter] Received start with term:",
      raw,
      "-> query:",
      currentSearchQuery
    );

    if (!bulkDeleteRunning) {
      processBulkDeletionLoop();
    }
    sendResponse({ status: "started" });
    return true;
  }

  if (
    message.type === "STOP_DYNAMIC_DELETE" ||
    message.type === "STOP_LINKEDIN_DELETE"
  ) {
    bulkDeleteRunning = false;
    sendResponse({ status: "stopped" });
    return true;
  }
});
