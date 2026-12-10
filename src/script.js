(function (/** @type {Window} */ window, /** @type {Document} */ document) {
  /**
   * Initialize a persistent `<details>` element:
   * - Load its open/closed state from `localStorage`.
   * - Register event handlers to persist its open/closed state to `localStorage`.
   */
  function initPersistentDetailsElement(
    /** @type {HTMLDetailsElement} */ elem,
  ) {
    const id = elem.getAttribute("id");
    if (!id) {
      console.warn("Details element has no id. Skipping.", elem);
      return;
    }
    const key = `details-${id}-open`;
    loadDetailsOpenState(key, elem);
    elem.addEventListener("toggle", () => {
      saveDetailsOpenState(key, elem);
    });
  }

  /**
   * Load the open/closed state of a `<details>` element from `localStorage` and apply it.
   */
  function loadDetailsOpenState(
    /** @type {string} */ key,
    /** @type {HTMLDetailsElement} */ elem,
  ) {
    try {
      const savedState = window.localStorage.getItem(key);
      switch (savedState) {
        case null:
          // No saved state; retain HTML default.
          break;
        case "open":
          elem.open = true;
          break;
        case "closed":
          elem.open = false;
          break;
        default:
          console.warn(
            `Unexpected saved state for key "${key}": ${savedState}`,
          );
          break;
      }
    } catch (error) {
      console.warn(
        `Unable to read the saved details open state for key "${key}": ${error}`,
      );
    }
  }

  /**
   * Save the open/closed state of a `<details>` element to `localStorage`.
   */
  function saveDetailsOpenState(
    /** @type {string} */ key,
    /** @type {HTMLDetailsElement} */ elem,
  ) {
    try {
      window.localStorage.setItem(key, elem.open ? "open" : "closed");
    } catch (error) {
      console.warn(
        `Unable to save details open state for key "${key}": ${error}`,
      );
    }
  }

  // Initialize persistent `<details>` elements.
  document
    .querySelectorAll("details[data-persist=true]")
    .forEach(initPersistentDetailsElement);
})(window, document);
