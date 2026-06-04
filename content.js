(() => {
  const DATA_PREFIX = "navigationLinkUrlConverter";
  const DATA_ORIGINAL_HTML = `${DATA_PREFIX}OriginalHtml`;
  const DATA_ORIGINAL_TITLE = `${DATA_PREFIX}OriginalTitle`;
  const DATA_REWRITTEN_URL = `${DATA_PREFIX}RewrittenUrl`;
  const REWRITTEN_CLASS = "navigation-link-url-converter__rewritten";

  const supportedUrl = (url) => url.protocol === "http:" || url.protocol === "https:";

  const normalizeUrl = (anchor) => {
    const rawHref = anchor.getAttribute("href");

    if (!rawHref || rawHref.trim() === "" || rawHref.trim().startsWith("#")) {
      return null;
    }

    try {
      const url = new URL(rawHref, window.location.href);
      return supportedUrl(url) ? url.href : null;
    } catch {
      return null;
    }
  };

  const hasVisibleText = (anchor) => {
    if (!anchor.textContent || anchor.textContent.trim() === "") {
      return false;
    }

    return anchor.getClientRects().length > 0;
  };

  const convertAnchor = (anchor) => {
    const resolvedUrl = normalizeUrl(anchor);

    if (!resolvedUrl || !hasVisibleText(anchor)) {
      return;
    }

    if (anchor.dataset[DATA_REWRITTEN_URL] === resolvedUrl) {
      return;
    }

    if (!anchor.dataset[DATA_ORIGINAL_HTML]) {
      anchor.dataset[DATA_ORIGINAL_HTML] = anchor.innerHTML;
    }

    if (!anchor.dataset[DATA_ORIGINAL_TITLE]) {
      anchor.dataset[DATA_ORIGINAL_TITLE] = anchor.getAttribute("title") || "";
    }

    const originalLabel = anchor.textContent.trim();
    anchor.textContent = resolvedUrl;
    anchor.title = originalLabel ? `${originalLabel} -> ${resolvedUrl}` : resolvedUrl;
    anchor.dataset[DATA_REWRITTEN_URL] = resolvedUrl;
    anchor.classList.add(REWRITTEN_CLASS);
  };

  const convertLinks = (root = document) => {
    if (root instanceof HTMLAnchorElement) {
      convertAnchor(root);
      return;
    }

    if (!root.querySelectorAll) {
      return;
    }

    root.querySelectorAll("a[href]").forEach(convertAnchor);
  };

  const scheduleConvert = (() => {
    let frame = 0;

    return (root = document) => {
      if (frame) {
        cancelAnimationFrame(frame);
      }

      frame = requestAnimationFrame(() => {
        frame = 0;
        convertLinks(root);
      });
    };
  })();

  convertLinks();

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "attributes" && mutation.target instanceof HTMLAnchorElement) {
        scheduleConvert(mutation.target);
        continue;
      }

      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          scheduleConvert(node);
        }
      }
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["href"]
  });
})();
