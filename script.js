
document.querySelectorAll('a[href^=""]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Toggle mobile menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

  
    // === SCROLL REVEAL ANIMATION ===
    const sections = document.querySelectorAll("section");

    const revealOnScroll = () => {
      const triggerBottom = window.innerHeight * 0.8;

      sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;

        if (top < triggerBottom) {
          sec.classList.add("show");
        } else {
          sec.classList.remove("show");
        }
      });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // trigger on load
  
