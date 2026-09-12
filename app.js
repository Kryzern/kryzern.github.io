/**
 * ETHAN DSOUZA // ACADEMIC PORTFOLIO
 * Typewriter animation, mouse spotlight, top bar navigation, and inspector drawer.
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

  // 3. Top Bar Navigation & ScrollSpy
  const navTabs = document.querySelectorAll(".subject-tab");
  const subjectSections = document.querySelectorAll(".subject-card");

  navTabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = tab.getAttribute("data-target");
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ScrollSpy to highlight current visible subject
  function updateScrollSpy() {
    const scrollPos = window.scrollY + 120;
    subjectSections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navTabs.forEach((tab) => {
          if (tab.getAttribute("data-target") === id) {
            tab.classList.add("active");
          } else {
            tab.classList.remove("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  updateScrollSpy();

  // 4. Interactive Inspector Drawer (Wow factor detail preview)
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
