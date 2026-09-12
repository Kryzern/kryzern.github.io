/**
 * ETHAN DSOUZA // PORTFOLIO CLIENT LOGIC
 * Minimalist, dependency-free telemetry & terminal emulation.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Live UTC Clock
  const clockEl = document.getElementById("utc-clock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getUTCHours()).padStart(2, "0");
    const minutes = String(now.getUTCMinutes()).padStart(2, "0");
    const seconds = String(now.getUTCSeconds()).padStart(2, "0");
    clockEl.textContent = `${hours}:${minutes}:${seconds} UTC`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 2. Toast Notification
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  // 3. Quick Copy Email
  const copyBtn = document.getElementById("quick-copy-email");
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

  // PGP Key Card info
  const sshCard = document.getElementById("ssh-card");
  if (sshCard) {
    sshCard.addEventListener("click", () => {
      showToast("GPG Key ID: 4A89 F01B 229C D6E1");
    });
  }

  // 4. Emulated Terminal Drawer
  const cliTrigger = document.getElementById("cli-trigger");
  const termDrawer = document.getElementById("terminal-drawer");
  const termCloseBtn = document.getElementById("term-close-btn");
  const termForm = document.getElementById("term-form");
  const termInput = document.getElementById("term-input");
  const termOutput = document.getElementById("term-output");

  function openTerminal() {
    if (!termDrawer) return;
    termDrawer.classList.add("open");
    termDrawer.setAttribute("aria-hidden", "false");
    setTimeout(() => {
      if (termInput) termInput.focus();
    }, 150);
  }

  function closeTerminal() {
    if (!termDrawer) return;
    termDrawer.classList.remove("open");
    termDrawer.setAttribute("aria-hidden", "true");
    if (termInput) termInput.blur();
  }

  function toggleTerminal() {
    if (termDrawer && termDrawer.classList.contains("open")) {
      closeTerminal();
    } else {
      openTerminal();
    }
  }

  if (cliTrigger) cliTrigger.addEventListener("click", toggleTerminal);
  if (termCloseBtn) termCloseBtn.addEventListener("click", closeTerminal);

  function appendTermLine(text, className = "") {
    if (!termOutput) return;
    const line = document.createElement("div");
    line.className = `term-line ${className}`.trim();
    line.textContent = text;
    termOutput.appendChild(line);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  const commands = {
    help: () => [
      "Available commands:",
      "  whoami       Print short bio and system role",
      "  projects     List featured software projects",
      "  stack        Print languages and tooling",
      "  education    Show university study details",
      "  contact      Display communication channels",
      "  clear        Clear screen buffer",
      "  exit         Close this terminal"
    ],
    whoami: () => [
      "Ethan Dsouza",
      "Role: Computer Science Student / Systems & Software",
      "Focus: Low-level engineering, networking, compilers, Linux"
    ],
    projects: () => [
      "PRJ-01 // SysTrace CLI (C, Linux procfs, POSIX)",
      "PRJ-02 // KV-Engine (Go, log-structured storage, crash recovery)",
      "PRJ-03 // Micro-AST Parser (Rust, recursive descent, bytecode)",
      "PRJ-04 // EtherNet Packet Inspector (C++, raw sockets, protocol decoder)",
      "Type `cat projects` on web view to jump directly to section 01."
    ],
    stack: () => [
      "Languages : C, C++20, Go, Rust, Python, TypeScript",
      "Systems   : Linux (Arch / Debian), POSIX APIs, Bash",
      "Tools     : Make, CMake, Cargo, GDB, Valgrind, Git, Docker"
    ],
    education: () => [
      "Degree     : BSc in Computer Science (2023 - 2027 expected)",
      "Coursework : Systems Software, Compilers, OS, Networks, Algorithms"
    ],
    contact: () => [
      "GitHub   : https://github.com/Kryzern",
      "Email    : ethan@example.com",
      "LinkedIn : https://linkedin.com/in/ethandsouza"
    ],
    clear: () => {
      if (termOutput) termOutput.innerHTML = "";
      return null;
    },
    exit: () => {
      closeTerminal();
      return ["Terminal session closed."];
    }
  };

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawCmd = termInput.value.trim();
      if (!rawCmd) return;

      appendTermLine(`kryzern@portfolio:~$ ${rawCmd}`, "cmd-echo");
      const cmdKey = rawCmd.toLowerCase();

      if (commands[cmdKey]) {
        const res = commands[cmdKey]();
        if (Array.isArray(res)) {
          res.forEach((line) => appendTermLine(line));
        }
      } else {
        appendTermLine(`bash: command not found: ${rawCmd}. Type "help" for a list of commands.`);
      }

      termInput.value = "";
    });
  }

  // 5. Global Keyboard Shortcuts
  window.addEventListener("keydown", (e) => {
    // If typing inside an input and not pressing Escape, skip hotkeys
    const isInputFocused = document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA");

    if (e.key === "Escape") {
      if (termDrawer && termDrawer.classList.contains("open")) {
        closeTerminal();
      }
      return;
    }

    if (isInputFocused) return;

    if (e.key === "t" || e.key === "T") {
      e.preventDefault();
      toggleTerminal();
      return;
    }

    const sectionMap = {
      "1": "projects",
      "2": "systems",
      "3": "background",
      "4": "transmissions"
    };

    if (sectionMap[e.key]) {
      const target = document.getElementById(sectionMap[e.key]);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});
