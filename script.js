document.addEventListener("DOMContentLoaded", () => {

  // 1. Dark / Light Mode
  const themeToggle = document.getElementById("themeToggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");

      const isDark = document.body.classList.contains("dark-theme");

      themeToggle.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
    });
  }

  // 2. Email Validation
  const contactForm = document.getElementById("contactForm");
  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  const formMessage = document.getElementById("formMessage");

  if (contactForm && emailInput) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        emailError.textContent = "Please enter your email address.";
        return;
      }

      if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        return;
      }

      emailError.textContent = "";
      formMessage.textContent = "Your email looks valid. Thank you!";
      contactForm.reset();
    });

    emailInput.addEventListener("input", () => {
      emailError.textContent = "";
      formMessage.textContent = "";
    });
  }

  // 3. Back to Top Button
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 300);
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

});
