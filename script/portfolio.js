// =========================================================
// PORTFOLIO JAVASCRIPT
// Handles GitHub projects, email functionality and navigation.
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

  // =======================================================
  // GITHUB PROJECTS - AUTOMATIC REPOSITORY INFORMATION
  // =======================================================

  async function updateGitHubProjects() {

    // Find all project cards connected to GitHub.
    const projectCards = document.querySelectorAll("[data-github-repo-id]");

    projectCards.forEach(async (card) => {

      const repositoryId = card.dataset.githubRepoId;

      const projectName = card.querySelector("[data-project-name]");
      const projectDescription = card.querySelector("[data-project-description]");
      const githubLink = card.querySelector("[data-github-link]");

      if (!repositoryId) return;

      try {
        // Fetch repository information using its permanent ID.
        const response = await fetch(
          `https://api.github.com/repositories/${repositoryId}`
        );

        if (!response.ok) {
          throw new Error(`GitHub API error: ${response.status}`);
        }

        const repository = await response.json();

        // Automatically update the project name.
        if (projectName) {
          projectName.textContent = repository.name;
        }

        // Automatically update the project description.
        // Keep the existing description if GitHub has none.
        if (projectDescription && repository.description) {
          projectDescription.textContent = repository.description;
        }

        // Automatically update the GitHub repository link.
        if (githubLink) {
          githubLink.href = repository.html_url;
        }

      } catch (error) {
        console.error(
          `Unable to update GitHub project ${repositoryId}:`,
          error
        );
      }
    });
  }

  // Initialize automatic GitHub project updates.
  updateGitHubProjects();


  // =======================================================
  // CONTACT SECTION - COPY EMAIL
  // =======================================================

  const copyEmailButton = document.getElementById("copyEmail");
  const email = "moisebasilwango13@gmail.com";

  if (copyEmailButton) {
    copyEmailButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);

        copyEmailButton.textContent = "Copied! ✓";
        copyEmailButton.classList.add("copied");

        // Restore the original button text after 2 seconds.
        setTimeout(() => {
          copyEmailButton.textContent = "Copy Email";
          copyEmailButton.classList.remove("copied");
        }, 2000);

      } catch (error) {
        console.error("Unable to copy email:", error);
        alert("Unable to copy email. Please copy it manually.");
      }
    });
  }


  // =======================================================
  // CONTACT SECTION - SEND EMAIL MODAL
  // =======================================================

  const sendEmailButton = document.getElementById("sendEmail");
  const emailModal = document.getElementById("emailModal");
  const closeEmailModal = document.getElementById("closeEmailModal");

  const gmailOption = document.getElementById("gmailOption");
  const defaultEmailOption = document.getElementById("defaultEmailOption");

  // Open the email selection modal.
  if (sendEmailButton && emailModal) {
    sendEmailButton.addEventListener("click", () => {
      emailModal.classList.add("active");
      emailModal.setAttribute("aria-hidden", "false");
    });
  }

  // Close the email selection modal.
  const closeModal = () => {
    if (!emailModal) return;

    emailModal.classList.remove("active");
    emailModal.setAttribute("aria-hidden", "true");

    // Return keyboard focus to the Send Email button.
    if (sendEmailButton) {
      sendEmailButton.focus();
    }
  };

  if (closeEmailModal) {
    closeEmailModal.addEventListener("click", closeModal);
  }

  // Close modal when clicking outside its content.
  if (emailModal) {
    emailModal.addEventListener("click", (event) => {
      if (event.target === emailModal) {
        closeModal();
      }
    });
  }

  // Gmail web option.
  if (gmailOption) {
    gmailOption.addEventListener("click", () => {
      const subject = encodeURIComponent("Portfolio Inquiry");

      const body = encodeURIComponent(
        "Hello Moïse,\n\nI came across your portfolio and would like to get in touch.\n\n"
      );

      const gmailURL =
        `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;

      window.open(gmailURL, "_blank", "noopener,noreferrer");

      closeModal();
    });
  }

  // Default email application option.
  if (defaultEmailOption) {
    defaultEmailOption.addEventListener("click", () => {
      const subject = encodeURIComponent("Portfolio Inquiry");

      const body = encodeURIComponent(
        "Hello Moïse,\n\nI came across your portfolio and would like to get in touch.\n\n"
      );

      window.location.href =
        `mailto:${email}?subject=${subject}&body=${body}`;

      closeModal();
    });
  }


  // =======================================================
  // NAVIGATION - MOBILE MENU
  // =======================================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // Open and close the mobile navigation menu.
  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      // Update the menu icon.
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close the menu after selecting a navigation link.
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });

    // Close the menu when clicking outside it.
    document.addEventListener("click", (event) => {
      const clickedInsideMenu = navLinks.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      }
    });
  }


  // =======================================================
  // KEYBOARD ACCESSIBILITY
  // =======================================================

  document.addEventListener("keydown", (event) => {

    // Close the email modal with Escape.
    if (event.key === "Escape" && emailModal?.classList.contains("active")) {
      closeModal();
    }

    // Close the mobile menu with Escape.
    if (event.key === "Escape" && navLinks?.classList.contains("active")) {
      navLinks.classList.remove("active");

      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
        menuToggle.focus();
      }
    }
  });

});