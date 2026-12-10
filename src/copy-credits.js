(function (/** @type {Window} */ window, /** @type {Document} */ document) {
  /** @type {HTMLButtonElement} */
  const copyBtn = document.querySelector("button.copy-credits-button");
  /** @type {HTMLDListElement} */
  const creditsList = document.querySelector("dl.film-credits");
  /** @type {HTMLParagraphElement} */
  const status = document.querySelector(".copy-credits-status");

  if (!copyBtn || !creditsList || !status) {
    throw new Error("The copy-credits script requires its button, credits list, and status element.");
  }

  copyBtn.addEventListener("click", async () => {
    const creditRows = Array.from(creditsList.querySelectorAll(":scope > div"));
    const creditLines = creditRows.map((row) => {
      const role = row.querySelector("dt")?.textContent?.trim();
      const name = row.querySelector("dd")?.textContent?.trim();
      return role && name ? `${role}: ${name}` : "";
    });

    if (creditLines.length === 0 || creditLines.some((line) => line === "")) {
      status.textContent = "Credits are unavailable to copy.";
      return;
    }

    if (!navigator.clipboard?.writeText) {
      status.textContent = "Clipboard access is unavailable in this browser.";
      return;
    }

    try {
      await navigator.clipboard.writeText(creditLines.join("\n"));
      status.textContent = "Credits copied to clipboard.";
    } catch (error) {
      console.error("Failed to copy film credits:", error);
      status.textContent = "Could not copy credits. Check clipboard permissions and try again.";
    }
  });
})(window, document);
