// The Stands — Moederdagcadeau Landing Page

// ========================
// FAQ Accordion
// ========================

document.querySelectorAll('.faq__question').forEach(function (button) {
  button.addEventListener('click', function () {
    var item = this.closest('.faq__item');
    var isOpen = item.classList.contains('faq__item--open');

    // Close all items
    document.querySelectorAll('.faq__item--open').forEach(function (openItem) {
      openItem.classList.remove('faq__item--open');
      openItem.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
    });

    // Toggle clicked item
    if (!isOpen) {
      item.classList.add('faq__item--open');
      this.setAttribute('aria-expanded', 'true');
    }
  });
});

// ========================
// Scroll Fade-In Animations
// ========================

var fadeElements = document.querySelectorAll('.usps, .showcase, .personas, .story, .faq, .final-cta');

var fadeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in--visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeElements.forEach(function (el) {
  el.classList.add('fade-in');
  fadeObserver.observe(el);
});

// ========================
// Hamburger Menu
// ========================

var hamburger = document.querySelector('.nav__hamburger');
var navLinks = document.querySelector('.nav__links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('nav__links--open');
    hamburger.classList.toggle('nav__hamburger--open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('nav__links--open');
      hamburger.classList.remove('nav__hamburger--open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}
