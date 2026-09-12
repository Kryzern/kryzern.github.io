/**
 * ETHAN DSOUZA // ACADEMIC PORTFOLIO
 * Typewriter animation and subject filter logic.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Typewriter Animation for "Ethan Dsouza"
  const typedEl = document.getElementById("typed-text");
  const fullName = "Ethan Dsouza";
  let charIndex = 0;

  function typeLetter() {
    if (!typedEl) return;
    if (charIndex < fullName.length) {
      typedEl.textContent += fullName.charAt(charIndex);
      charIndex++;
      const nextDelay = 80 + Math.random() * 40;
      setTimeout(typeLetter, nextDelay);
    }
  }

  // Start typing after brief initial render delay
  setTimeout(typeLetter, 200);

  // 2. Subject Filtering (Dropdown and Tab Pills)
  const dropdown = document.getElementById("subject-dropdown");
  const pills = document.querySelectorAll(".pill-btn");
  const cards = document.querySelectorAll(".subject-card");

  function filterSubject(targetSubject) {
    // Update cards visibility
    cards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (targetSubject === "all" || category === targetSubject) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });

    // Sync dropdown
    if (dropdown && dropdown.value !== targetSubject) {
      dropdown.value = targetSubject;
    }

    // Sync pills
    pills.forEach((pill) => {
      const pillSubject = pill.getAttribute("data-subject");
      if (pillSubject === targetSubject) {
        pill.classList.add("active");
        pill.setAttribute("aria-selected", "true");
      } else {
        pill.classList.remove("active");
        pill.setAttribute("aria-selected", "false");
      }
    });
  }

  // Dropdown event
  if (dropdown) {
    dropdown.addEventListener("change", (e) => {
      filterSubject(e.target.value);
    });
  }

  // Pill click events
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const subject = pill.getAttribute("data-subject");
      if (subject) {
        filterSubject(subject);
      }
    });
  });

  // 3. Email Copy Action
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
});
