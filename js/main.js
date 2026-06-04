/* ================================
   ENDARK TECH — Main JavaScript
   ================================ */

// ===== NAVBAR: Scroll Behaviour =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== HAMBURGER MENU (Mobile) =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is tapped
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ===== ACTIVE NAV LINK on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = { root: null, rootMargin: '-40% 0px -55% 0px', threshold: 0 };
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);
sections.forEach(section => sectionObserver.observe(section));

// ===== SCROLL REVEAL ANIMATIONS =====
const revealEls = document.querySelectorAll(
  '.service-card, .about-card, .why-item, .info-card, .about-inner, .section-header, .contact-form'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== SERVICE CARD STAGGERED DELAY =====
document.querySelectorAll('.service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});

// ===== CONTACT FORM SUBMIT =====
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.btn-primary');
  const successMsg = document.getElementById('formSuccess');

  btn.disabled = true;
  btn.textContent = 'Sending…';

  // Send AJAX request to FormSubmit forwarding to endarktech@gmail.com
  fetch("https://formsubmit.co/ajax/endarktech@gmail.com", {
    method: "POST",
    body: new FormData(form)
  })
  .then(response => {
    if (!response.ok) throw new Error('Submission failed');
    return response.json();
  })
  .then(data => {
    btn.textContent = 'Message Sent ✓';
    btn.style.background = '#16A34A';
    successMsg.style.display = 'block';
    form.reset();

    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Send Message →';
      btn.style.background = '';
      successMsg.style.display = 'none';
    }, 4000);
  })
  .catch(error => {
    console.error("Form submit error:", error);
    btn.textContent = 'Error sending message';
    btn.style.background = '#DC2626';

    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Send Message →';
      btn.style.background = '';
    }, 4000);
  });
}

// ===== SMOOTH LOGO FALLBACK =====
// If logo.png exists, show it; otherwise show text logo
document.querySelectorAll('.nav-logo img, .footer-brand img').forEach(img => {
  img.addEventListener('load', () => {
    const fallback = img.nextElementSibling;
    if (fallback) fallback.style.display = 'none';
    img.style.display = 'block';
  });
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const fallback = img.nextElementSibling;
    if (fallback) fallback.style.display = 'flex';
  });
});
