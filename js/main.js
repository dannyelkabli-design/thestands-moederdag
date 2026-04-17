// The Stands — Moederdagcadeau Landing Page

// ========================
// Gold Floating Particles
// ========================

(function () {
  var canvas = document.getElementById('particles');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var particles = [];
  var particleCount = 50;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: -Math.random() * 0.5 - 0.1,
      opacity: Math.random() * 0.5 + 0.1,
      opacitySpeed: (Math.random() - 0.5) * 0.008,
      hue: Math.random() * 30 + 35 // gold range
    };
  }

  function init() {
    resize();
    for (var i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }
    animate();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function (p) {
      p.x += p.speedX;
      p.y += p.speedY;
      p.opacity += p.opacitySpeed;

      if (p.opacity <= 0.05 || p.opacity >= 0.6) p.opacitySpeed *= -1;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = 'hsla(' + p.hue + ', 55%, 60%, ' + p.opacity + ')';
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = 'hsla(' + p.hue + ', 55%, 60%, ' + (p.opacity * 0.15) + ')';
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  init();
})();

// ========================
// Parallax on Hero Background
// ========================

(function () {
  var hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', function () {
    var scrolled = window.pageYOffset;
    if (scrolled < window.innerHeight) {
      hero.style.backgroundPositionY = (scrolled * 0.4) + 'px';
    }
  }, { passive: true });
})();

// ========================
// Mouse-tracking glow on hero
// ========================

(function () {
  var overlay = document.querySelector('.hero__overlay');
  if (!overlay) return;

  document.querySelector('.hero').addEventListener('mousemove', function (e) {
    var rect = this.getBoundingClientRect();
    var x = ((e.clientX - rect.left) / rect.width) * 100;
    var y = ((e.clientY - rect.top) / rect.height) * 100;
    overlay.style.background =
      'radial-gradient(circle at ' + x + '% ' + y + '%, ' +
      'rgba(201,169,110,0.08) 0%, ' +
      'rgba(13,13,13,0.7) 40%, ' +
      'rgba(13,13,13,0.85) 100%)';
  });
})();

// ========================
// Smooth counter for urgency
// ========================

(function () {
  var targetDate = new Date('2026-05-07T23:59:59');

  function updateCountdown() {
    var now = new Date();
    var diff = targetDate - now;
    if (diff <= 0) return;

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    var urgencyEl = document.querySelector('.hero__urgency');
    if (urgencyEl && days <= 30) {
      urgencyEl.innerHTML = 'Nog <strong style="color: var(--gold);">' + days + ' dagen ' + hours + ' uur</strong> · Bestel op tijd voor Moederdag';
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 60000);
})();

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
// Scroll Fade-In Animations (enhanced with stagger)
// ========================

var fadeElements = document.querySelectorAll('.usps, .showcase, .personas, .story, .faq, .final-cta');

var fadeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in--visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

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

// ========================
// Magnetic CTA Button
// ========================

(function () {
  document.querySelectorAll('.btn--gold').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = this.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      this.style.transform = 'translate(' + (x * 0.15) + 'px, ' + (y * 0.15) + 'px)';
    });

    btn.addEventListener('mouseleave', function () {
      this.style.transform = 'translate(0, 0)';
    });
  });
})();

// ========================
// Tilt effect on cards
// ========================

(function () {
  document.querySelectorAll('.persona-card, .usp-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = this.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;
      var y = (e.clientY - rect.top) / rect.height;
      var rotateX = (y - 0.5) * -8;
      var rotateY = (x - 0.5) * 8;
      this.style.transform = 'perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
      this.style.transition = 'transform 0.5s ease-out, border-color 0.3s, box-shadow 0.3s';
    });

    card.addEventListener('mouseenter', function () {
      this.style.transition = 'transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s';
    });
  });
})();
