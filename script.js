// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// Contact form → WhatsApp redirect
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const d = new FormData(this);
  const msg = `Hi, I'm ${d.get('name')}.%0AEmail: ${d.get('email')}%0APhone: ${d.get('phone') || 'N/A'}%0AService: ${d.get('service')}%0A%0A${d.get('message')}`;
  window.open(`https://wa.me/918374305125?text=${msg}`, '_blank');
  this.reset();
  alert('Redirecting to WhatsApp! If it didn\'t open, please call +91 8374305125');
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .portfolio-featured, .portfolio-note, .why-card, .testimonial-card, .process-step, .trust-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s, transform 0.5s';
  observer.observe(el);
});
