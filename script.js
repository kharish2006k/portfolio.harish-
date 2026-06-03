/**
 * HARISH KUMAR — PORTFOLIO SCRIPT
 * Handles animations, particles, scroll effects, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initParticles();
  initFormValidation();
  initSkillBars();

  // Theme toggle logic
  const themeToggleBtn = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark mode
  document.body.setAttribute('data-theme', storedTheme);
  updateIcon(storedTheme);
  
  function updateIcon(theme) {
    const icon = document.getElementById('theme-icon');
    if (!icon) return;
    if (theme === 'dark') {
      icon.className = 'fa-solid fa-moon';
      icon.setAttribute('aria-label', 'Switch to light mode');
    } else {
      icon.className = 'fa-solid fa-sun';
      icon.setAttribute('aria-label', 'Switch to dark mode');
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      // Toggle logic relies on existing state being explicitly set
      const current = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', current);
      localStorage.setItem('theme', current);
      updateIcon(current);
    });
  }
});

/* ── 1. Navbar Scroll Effect ── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  // Handle scroll styling
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active state
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });
}

/* ── 2. Mobile Menu Toggle ── */
function initMobileMenu() {
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks = document.getElementById('nav-links');
  const navItems = navLinks.querySelectorAll('a');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      closeMenu();
    });
  });

  function openMenu() {
    navLinks.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

/* ── 3. Scroll Reveal Animations ── */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
}

/* ── 4. Floating Particles in Hero ── */
function initParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;

  const particleCount = 15;
  const colors = ['rgba(56, 189, 248, 0.4)', 'rgba(99, 102, 241, 0.4)', 'rgba(52, 211, 153, 0.4)'];

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero-particle';
    
    // Randomize properties
    const size = Math.random() * 6 + 2; // 2px to 8px
    const left = Math.random() * 100; // 0% to 100%
    const animDuration = Math.random() * 10 + 10; // 10s to 20s
    const animDelay = Math.random() * 5; // 0s to 5s
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.background = color;
    particle.style.boxShadow = `0 0 10px ${color}`;
    particle.style.animationDuration = `${animDuration}s`;
    particle.style.animationDelay = `${animDelay}s`;

    container.appendChild(particle);
  }
}

/* ── 5. Skill Bars Animation ── */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-bar-fill');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        fill.style.width = `${width}%`;
        observer.unobserve(fill);
      }
    });
  }, {
    threshold: 0.5
  });

  fills.forEach(fill => {
    observer.observe(fill);
  });
}

/* ── 6. Contact Form Validation & Mock Submit ── */
function initFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const messageInput = document.getElementById('form-message');
  const statusDiv = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');
  const btnText = document.getElementById('submit-btn-text');

  form.addEventListener('submit', (e) => {
    // If you want to use real Formspree, you could let the form submit naturally
    // But for this portfolio demo, we'll intercept and validate, and mock the submission
    // unless you want real submission (then remove e.preventDefault() if valid).
    e.preventDefault(); 
    
    let isValid = true;
    
    // Reset status
    statusDiv.className = 'form-status';
    statusDiv.textContent = '';
    
    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'name-error');
      isValid = false;
    } else {
      hideError(nameInput, 'name-error');
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      showError(emailInput, 'email-error');
      isValid = false;
    } else {
      hideError(emailInput, 'email-error');
    }

    // Validate Message
    if (messageInput.value.trim().length < 10) {
      showError(messageInput, 'message-error');
      isValid = false;
    } else {
      hideError(messageInput, 'message-error');
    }

    if (isValid) {
      // Show loading state
      const originalText = btnText.textContent;
      btnText.textContent = 'Sending...';
      submitBtn.disabled = true;

      // Mock network request delay
      setTimeout(() => {
        // Success
        statusDiv.className = 'form-status success';
        statusDiv.textContent = 'Message sent successfully! I will get back to you soon.';
        
        // Reset form
        form.reset();
        
        // Reset button
        btnText.textContent = originalText;
        submitBtn.disabled = false;
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          statusDiv.style.display = 'none';
        }, 5000);
      }, 1500);

      // Note: If you want real Formspree submission, you would do:
      // form.submit(); 
      // instead of the setTimeout block above.
    }
  });

  function showError(input, errorId) {
    input.classList.add('error');
    document.getElementById(errorId).classList.add('visible');
  }

  function hideError(input, errorId) {
    input.classList.remove('error');
    document.getElementById(errorId).classList.remove('visible');
  }
}

