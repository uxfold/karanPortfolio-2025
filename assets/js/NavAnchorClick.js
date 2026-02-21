document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section[id]"); // All sections with IDs
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link"); // All navigation links

  const detectVisibleSection = () => {
    const viewportHeight = window.innerHeight;

    sections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;
      const sectionHeight = section.offsetHeight;

      // Check if 80% of the section is visible in the viewport
      if (sectionTop >= -0.2 * sectionHeight && sectionTop <= viewportHeight * 0.2) {
        // Highlight the corresponding nav link
        navLinks.forEach((link) => link.classList.remove("active"));
        const activeLink = document.querySelector(`.navbar-nav .nav-link[href="#${section.id}"]`);
        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  };

  // Run on scroll
  window.addEventListener("scroll", detectVisibleSection);

  // Run on page load to ensure correct link is highlighted initially
  detectVisibleSection();
});
