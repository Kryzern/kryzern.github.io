/**
 * ETHAN DSOUZA // ACADEMIC PORTFOLIO
 * Tab view switching, typewriter animation, mouse spotlight, and inspector drawer.
 */

function initPortfolio() {
  // 1. Typewriter Animation for "Ethan Dsouza"
  const typedEl = document.getElementById("typed-text");
  const fullName = "Ethan Dsouza";
  let charIndex = 0;

  if (typedEl && typedEl.textContent === "") {
    function typeLetter() {
      if (charIndex < fullName.length) {
        typedEl.textContent += fullName.charAt(charIndex);
        charIndex++;
        const nextDelay = 75 + Math.random() * 35;
        setTimeout(typeLetter, nextDelay);
      }
    }
    setTimeout(typeLetter, 120);
  }

  // 2. Cursor Spotlight (Interactive illumination of hairline grid)
  const spotlight = document.getElementById("spotlight");
  if (spotlight) {
    window.addEventListener("pointermove", (e) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    }, { passive: true });
  }

  // 3. Tab View Controller (Single clean view controlled from top bar)
  const tabs = document.querySelectorAll(".subject-tab, .nav-brand, .back-btn");
  const viewPanes = document.querySelectorAll(".tab-view");
  const overviewTiles = document.querySelectorAll(".overview-tile");

  function switchTab(tabKey) {
    const targetPane = document.getElementById(`view-${tabKey}`);
    if (!targetPane) return;

    // Toggle active view pane
    viewPanes.forEach((pane) => {
      pane.classList.remove("active");
    });
    targetPane.classList.add("active");

    // Toggle active tab in nav bar
    document.querySelectorAll(".subject-tab").forEach((btn) => {
      if (btn.getAttribute("data-tab") === tabKey) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      if (target) {
        switchTab(target);
        if (target === "overview") {
          history.pushState(null, "", window.location.pathname);
        } else {
          window.location.hash = target;
        }
      }
    });
  });

  overviewTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const target = tile.getAttribute("data-tab");
      if (target) {
        switchTab(target);
        window.location.hash = target;
      }
    });
  });

  // Handle URL hash on initial load or popstate
  function handleHash() {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (hash && document.getElementById(`view-${hash}`)) {
      switchTab(hash);
    } else {
      switchTab("overview");
    }
  }

  window.addEventListener("hashchange", handleHash);
  if (window.location.hash) {
    handleHash();
  }

  // 4. Interactive Inspector Drawer
  const drawer = document.getElementById("inspector-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerSubject = document.getElementById("drawer-subject");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerDetails = document.getElementById("drawer-details");
  const drawerCodeBlock = document.getElementById("drawer-code-block");
  const drawerCode = document.getElementById("drawer-code");
  const drawerTags = document.getElementById("drawer-tags");

  function openDrawer(itemEl) {
    if (!drawer || !backdrop) return;

    const subject = itemEl.getAttribute("data-subject") || "SUBJECT";
    const item = itemEl.getAttribute("data-item") || "Item";
    const details = itemEl.getAttribute("data-details") || "";
    const code = itemEl.getAttribute("data-code");
    const rawTags = itemEl.getAttribute("data-tags") || "";

    drawerSubject.textContent = subject.toUpperCase();
    drawerTitle.textContent = item;
    drawerDetails.textContent = details;

    if (code) {
      drawerCode.textContent = code;
      drawerCodeBlock.style.display = "block";
    } else {
      drawerCodeBlock.style.display = "none";
      drawerCode.textContent = "";
    }

    drawerTags.innerHTML = "";
    if (rawTags) {
      rawTags.split(",").forEach((tag) => {
        const span = document.createElement("span");
        span.className = "drawer-tag";
        span.textContent = tag.trim();
        drawerTags.appendChild(span);
      });
    }

    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.classList.add("show");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.classList.remove("show");
    backdrop.setAttribute("aria-hidden", "true");
  }

  const interactiveItems = document.querySelectorAll(".interactive-item");
  interactiveItems.forEach((item) => {
    item.addEventListener("click", () => openDrawer(item));
  });

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
    }
  });

  // 5. Copy Email Action
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const email = copyBtn.getAttribute("data-email") || "ethan@example.com";
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Email copied: ${email}`);
      }).catch(() => {
        showToast(`Email: ${email}`);
      });
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
