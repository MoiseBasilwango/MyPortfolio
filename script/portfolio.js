
// Contact Section
document.addEventListener("DOMContentLoaded", () => {
  const copyEmailButton = document.getElementById("copyEmail");

  const email = "moisebasilwango13@gmail.com";

  if (copyEmailButton) {
    copyEmailButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);

        // Update button text
        copyEmailButton.textContent = "Copied! ✓";

        copyEmailButton.classList.add("copied");

        // Restore original button text
        setTimeout(() => {
          copyEmailButton.textContent = "Copy email";
          copyEmailButton.classList.remove("copied");
        }, 2000);

      } catch (error) {
        console.error("Failed to copy email:", error);
        copyEmailButton.textContent = "Copy failed";
      }
    });
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const sendEmail = document.getElementById("sendEmail");

  sendEmail.addEventListener("click", (event) => {
    event.preventDefault();

    const email = "moisebasilwango13@gmail.com";
    const subject = encodeURIComponent("Let's Work Together");

    const useGmail = confirm(
      "Choose your email option:\n\n" +
      "OK = Gmail Web\n" +
      "Cancel = Default Email Application"
    );

    if (useGmail) {
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      window.location.href =
        `mailto:${email}?subject=${subject}`;
    }
  });
});


// ========================================
// Mobile Navigation / Hamburger Menu
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Toggle mobile navigation
menuToggle.addEventListener("click", () => {
  const isExpanded =
    menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", !isExpanded);
  navLinks.classList.toggle("active");

  // Change hamburger icon
  menuToggle.textContent = isExpanded ? "☰" : "✕";
});

// Close menu when a navigation link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
  const clickedInsideMenu =
    navLinks.contains(event.target) ||
    menuToggle.contains(event.target);

  if (!clickedInsideMenu) {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }
});

// Close menu when pressing Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
    menuToggle.focus();
  }
});

