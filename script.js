// Dynamic Footer Year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll Progress Bar & Navbar Effect
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
  navbar.classList.toggle('scrolled', scrollTop > 40);
});

// Subtle Desktop Cursor Glow
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', (e) => {
  cursorGlow.style.opacity = '1';
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});
window.addEventListener('mouseleave', () => {
  cursorGlow.style.opacity = '0';
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Animated Role Typing Effect
const roles = [
  'Senior Web Developer',
  'UI/UX Designer',
  'WordPress Specialist',
  'Frontend Craftsman'
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedRole = document.getElementById('typedRole');

function typeEffect() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedRole.textContent = current.substring(0, charIndex--);
  } else {
    typedRole.textContent = current.substring(0, charIndex++);
  }

  let speed = isDeleting ? 55 : 95;
  if (!isDeleting && charIndex === current.length + 1) {
    speed = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }
  setTimeout(typeEffect, speed);
}
typeEffect();

// Animated Stat Counters
const counters = document.querySelectorAll('.stat-num[data-target]');
const counterObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      count += step;
      if (count >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = count + suffix;
      }
    }, 28);
    obs.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// Scroll Reveal Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 3D Tilt Hover Effect for Cards
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// Project Filter Tabs
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const categories = card.dataset.category || '';
      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Working SMTP / Email Delivery via FormSubmit AJAX (No Backend Required)
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
const submitBtn = document.getElementById('submitBtn');
const btnText = submitBtn.querySelector('.btn-text');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  formNote.textContent = '';
  formNote.className = 'form-note';
  submitBtn.disabled = true;
  btnText.textContent = 'Sending...';

  try {
    const formData = new FormData(contactForm);
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData
    });

    if (response.ok) {
      formNote.textContent = 'Message sent successfully! I will get back to you soon.';
      formNote.classList.add('success');
      contactForm.reset();
    } else {
      throw new Error('Submission failed');
    }
  } catch (err) {
    formNote.textContent = 'Could not send right now. Please email saivamshiworkml10@gmail.com directly.';
    formNote.classList.add('error');
  } finally {
    submitBtn.disabled = false;
    btnText.textContent = 'Send Message';
  }
});
