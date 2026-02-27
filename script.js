/* ====================================
   DESIGN PERSONALIZZE EMPRESAS
   Arquivo: script.js — 100+ Animations
   ==================================== */

// ========== LOADER ==========
function hideLoader() {
  const loader = document.getElementById('loader');
  if (!loader || loader.classList.contains('hidden')) return;
  loader.classList.add('hidden');
  setTimeout(() => { if (loader.parentNode) loader.remove(); }, 700);
  initAnimations();
}

// Multiple strategies to ensure loader always hides
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(hideLoader, 1800);
});
window.addEventListener('load', () => {
  setTimeout(hideLoader, 500);
});
// Hard failsafe — no matter what, hide after 3.5s
setTimeout(hideLoader, 3500);

// ========== CUSTOM CURSOR ==========
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

if (window.innerWidth > 768) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    }
  });

  function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    if (cursorFollower) {
      cursorFollower.style.left = followerX + 'px';
      cursorFollower.style.top = followerY + 'px';
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  const hoverEls = document.querySelectorAll('a, button, .service-card, .portfolio-item, .filter-btn');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor?.classList.add('cursor-hover');
      cursorFollower?.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor?.classList.remove('cursor-hover');
      cursorFollower?.classList.remove('cursor-hover');
    });
  });
}

// ========== PARTICLE SYSTEM ==========
const canvas = document.getElementById('particles-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

const PARTICLE_COLORS = [
  'rgba(123,47,190,', 'rgba(68,199,103,', 'rgba(192,64,184,',
  'rgba(155,77,202,', 'rgba(91,217,122,', 'rgba(217,102,209,'
];

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.colorBase = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
    this.opacity = Math.random() * 0.5 + 0.1;
    this.life = 1;
    this.decay = Math.random() * 0.001 + 0.0002;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= this.decay;

    if (mouse.x && mouse.y) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120;
        this.speedX -= (dx / dist) * force * 0.03;
        this.speedY -= (dy / dist) * force * 0.03;
      }
    }

    this.speedX *= 0.99;
    this.speedY *= 0.99;

    if (this.life <= 0 || this.x < -10 || this.x > canvas.width + 10
        || this.y < -10 || this.y > canvas.height + 10) {
      this.reset();
    }
  }

  draw() {
    if (!ctx) return;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.colorBase + (this.opacity * this.life) + ')';
    ctx.fill();
  }
}

class ConnectionLine {
  static draw(p1, p2, distance, maxDist) {
    if (!ctx) return;
    const opacity = (1 - distance / maxDist) * 0.12;
    ctx.beginPath();
    ctx.strokeStyle = `rgba(123,47,190,${opacity})`;
    ctx.lineWidth = 0.5;
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }
}

function initParticles() {
  const count = Math.min(120, Math.floor(canvas.width * canvas.height / 8000));
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function drawParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.update();
    p.draw();
  });

  const maxDist = 130;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        ConnectionLine.draw(particles[i], particles[j], dist, maxDist);
      }
    }
  }

  requestAnimationFrame(drawParticles);
}

if (canvas) {
  initParticles();
  drawParticles();
  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });
}

// ========== NAVIGATION ==========
const nav = document.querySelector('nav');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
  updateScrollProgress();
  handleRevealAnimations();
});

navToggle?.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks?.classList.toggle('open');
});

// Close nav when clicking a link (mobile)
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle?.classList.remove('open');
    navLinks?.classList.remove('open');
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id], div[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute('id') || '';
    }
  });
  navLinks?.querySelectorAll('a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) {
      a.classList.add('active');
    }
  });
});

// ========== SCROLL PROGRESS BAR ==========
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 3px; width: 0%;
  background: linear-gradient(90deg, #7B2FBE, #44C767, #C040B8);
  z-index: 9999; transition: width 0.1s linear;
  box-shadow: 0 0 10px rgba(123,47,190,0.5);
`;
document.body.prepend(progressBar);

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = Math.min(progress, 100) + '%';
}

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ========== INTERSECTION OBSERVER — REVEAL ANIMATIONS ==========
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

function handleRevealAnimations() {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });
}

// Service cards stagger
const serviceObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = document.querySelectorAll('.service-card');
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.classList.add('animated');
        }, i * 100);
      });
    }
  });
}, { threshold: 0.1 });

const servicesSection = document.getElementById('services');
if (servicesSection) serviceObserver.observe(servicesSection);

// Process steps stagger
const processObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const steps = document.querySelectorAll('.process-step');
      steps.forEach((step, i) => {
        setTimeout(() => {
          step.classList.add('animated');
          step.style.transition = `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`;
        }, i * 150);
      });
    }
  });
}, { threshold: 0.1 });

const processSection = document.getElementById('process');
if (processSection) processObserver.observe(processSection);

// Portfolio items stagger
const portfolioObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const items = document.querySelectorAll('.portfolio-item');
      items.forEach((item, i) => {
        setTimeout(() => {
          item.classList.add('animated');
          item.style.transition = `opacity 0.6s ease, transform 0.6s ease`;
        }, i * 100);
      });
    }
  });
}, { threshold: 0.05 });

const portfolioSection = document.getElementById('portfolio');
if (portfolioSection) portfolioObserver.observe(portfolioSection);

// Testimonials stagger
const testimonialsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = document.querySelectorAll('.testimonial-card');
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.classList.add('animated');
          card.style.transition = `opacity 0.8s ease ${i * 0.2}s, transform 0.8s ease ${i * 0.2}s`;
        }, i * 200);
      });
    }
  });
}, { threshold: 0.1 });

const testimonialsSection = document.getElementById('testimonials');
if (testimonialsSection) testimonialsObserver.observe(testimonialsSection);

function initAnimations() {
  handleRevealAnimations();
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });
}

// ========== COUNTER ANIMATIONS ==========
function animateCounter(el, target, duration = 2000, suffix = '') {
  let start = 0;
  const step = 16;
  const steps = duration / step;
  const increment = target / steps;
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target.toLocaleString('pt-BR') + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString('pt-BR') + suffix;
    }
  }, step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, 2000, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => {
  counterObserver.observe(el);
});

// ========== PORTFOLIO FILTER ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    portfolioItems.forEach((item, i) => {
      const itemCat = item.dataset.category;
      if (filter === 'all' || itemCat === filter) {
        item.style.display = 'block';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        }, i * 60);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.85)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 350);
      }
    });
  });
});

// ========== TILT EFFECT ON SERVICE CARDS ==========
const tiltCards = document.querySelectorAll('.service-card');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -6;
    const rotY = ((x - cx) / cx) * 6;

    card.style.transform = `translateY(-12px) perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    card.style.transition = 'none';

    // Update glow position
    const glow = card.querySelector('.card-glow');
    if (glow) {
      glow.style.left = x + 'px';
      glow.style.top = y + 'px';
    }
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = '';
  });
});

// ========== TEXT TYPEWRITER EFFECT ==========
const heroTitle = document.querySelector('.typewriter-text');
if (heroTitle) {
  const texts = ['Identidade Visual', 'Logotipos Únicos', 'Design que Vende'];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentText = texts[textIndex];
    if (isDeleting) {
      heroTitle.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      heroTitle.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 60 : 110;

    if (!isDeleting && charIndex === currentText.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }
  type();
}

// ========== PARALLAX EFFECTS ==========
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const shapes = document.querySelectorAll('.hero-bg-shapes .shape-1, .hero-bg-shapes .shape-2');

  if (heroContent && scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.25}px)`;
    heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
  }

  shapes.forEach((shape, i) => {
    shape.style.transform = `translateY(${scrollY * (i % 2 === 0 ? 0.1 : -0.1)}px)`;
  });

  // Parallax on portfolio items
  document.querySelectorAll('.portfolio-visual').forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const offset = (rect.top - window.innerHeight / 2) * 0.05;
      el.style.transform = `translateY(${offset}px)`;
    }
  });
});

// ========== HOVER MAGNETIC BUTTONS ==========
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-white').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform 0.4s ease';
    setTimeout(() => { btn.style.transition = ''; }, 400);
  });
});

// ========== RIPPLE EFFECT ON BUTTONS ==========
document.querySelectorAll('.btn-primary, .btn-white, .btn-outline-white, .form-submit').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      background: rgba(255,255,255,0.25);
      border-radius: 50%;
      left: ${e.clientX - rect.left - size/2}px;
      top: ${e.clientY - rect.top - size/2}px;
      transform: scale(0);
      animation: rippleAnim 0.6s ease forwards;
      pointer-events: none;
    `;
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(1); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// ========== CHATBOT ==========
const chatbotToggle = document.querySelector('.chatbot-toggle');
const chatbotWindow = document.querySelector('.chatbot-window');
const chatBody = document.querySelector('.chat-body');
const chatOptions = document.querySelector('.chat-options');
let chatOpen = false;

const botMessages = {
  welcome: 'Olá! 👋 Bem-vindo à Design Personalizze! Sou seu assistente virtual. Como posso te ajudar hoje?',
  logo: 'Ótima escolha! 🎨 Criamos logotipos únicos e profissionais que representam a essência da sua empresa. Nosso processo inclui briefing, esboços, refinamento e entrega em todos os formatos. Quer saber os valores?',
  identidade: 'Identidade Visual completa! 🌟 Desenvolvemos: Logo + Papelaria + Manual de Marca + Aplicações digitais e impressas. Um pacote completo para posicionar sua marca no mercado. Posso te mandar o portfólio!',
  social: 'Social Media Design é nosso forte! 📱 Criamos posts, stories, reels, banners, feeds temáticos e muito mais. Temos planos mensais com criação de conteúdo visual recorrente.',
  price: 'Nossos valores são personalizados de acordo com o projeto! 💰 Trabalhamos com orçamento sob medida para cada cliente. Entre em contato pelo WhatsApp para uma conversa rápida e gratuita!',
  portfolio: 'Adoramos mostrar nosso trabalho! 🖼️ Acesse a seção de portfólio aqui no site ou nos siga no Instagram @designpersonalizze para ver os projetos mais recentes!',
  contact: 'Fale conosco agora! 📞\n📱 WhatsApp: (11) 99999-9999\n📸 Instagram: @designpersonalizze\n📧 Email: contato@designpersonalizze.com.br',
  prazo: 'Os prazos variam por projeto! ⏱️ Logo simples: 3-5 dias úteis. Identidade Visual completa: 10-15 dias úteis. Social Media: entrega semanal. Sempre cumprimos o que prometemos!',
  fallback: 'Entendido! Para mais informações, nossos especialistas estão prontos para te atender. Entre em contato pelo WhatsApp ou preencha o formulário nesta página. 😊'
};

const questionOptions = [
  { icon: '🎨', text: 'Quero um logotipo', key: 'logo' },
  { icon: '✨', text: 'Identidade Visual completa', key: 'identidade' },
  { icon: '📱', text: 'Design para Redes Sociais', key: 'social' },
  { icon: '💰', text: 'Qual o investimento?', key: 'price' },
  { icon: '🖼️', text: 'Ver portfólio', key: 'portfolio' },
  { icon: '⏱️', text: 'Qual o prazo de entrega?', key: 'prazo' },
  { icon: '📞', text: 'Entrar em contato', key: 'contact' },
];

function addMessage(text, type = 'bot', delay = 0) {
  return new Promise(resolve => {
    setTimeout(() => {
      const msg = document.createElement('div');
      msg.className = `chat-msg ${type}`;

      const now = new Date();
      const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

      msg.innerHTML = `
        <div class="chat-bubble">${text.replace(/\n/g, '<br>')}</div>
        ${type === 'bot' ? `<div class="chat-time">${time}</div>` : ''}
      `;
      chatBody?.appendChild(msg);
      chatBody.scrollTop = chatBody.scrollHeight;
      resolve();
    }, delay);
  });
}

function showTyping() {
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot typing-msg';
  typing.innerHTML = `
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  chatBody?.appendChild(typing);
  chatBody.scrollTop = chatBody.scrollHeight;
  return typing;
}

function renderOptions() {
  if (!chatOptions) return;
  chatOptions.innerHTML = '';
  const label = document.createElement('div');
  label.className = 'chat-options-label';
  label.textContent = 'Escolha uma opção:';
  chatOptions.appendChild(label);
  questionOptions.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'chat-option-btn';
    btn.innerHTML = `<span class="opt-icon">${opt.icon}</span> ${opt.text}`;
    btn.addEventListener('click', () => handleOption(opt));
    chatOptions.appendChild(btn);
  });
}

async function handleOption(opt) {
  if (!chatBody || !chatOptions) return;

  // Add user message
  await addMessage(opt.text, 'user');

  // Disable options temporarily
  chatOptions.innerHTML = '';

  // Show typing
  const typing = showTyping();
  await new Promise(r => setTimeout(r, 900 + Math.random() * 600));
  typing.remove();

  // Bot response
  const response = botMessages[opt.key] || botMessages.fallback;
  await addMessage(response, 'bot');

  // Show options again with small delay
  setTimeout(renderOptions, 500);
}

function initChatbot() {
  chatbotToggle?.addEventListener('click', () => {
    chatOpen = !chatOpen;
    chatbotToggle.classList.toggle('open', chatOpen);
    chatbotWindow?.classList.toggle('open', chatOpen);

    if (chatOpen && chatBody && chatBody.children.length === 0) {
      // Initial greeting
      const typing = showTyping();
      setTimeout(() => {
        typing.remove();
        addMessage(botMessages.welcome).then(() => {
          setTimeout(renderOptions, 300);
        });
      }, 1200);
    }
  });
}

initChatbot();

// ========== FORM ANIMATIONS & VALIDATION ==========
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  // Floating label effect
  document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(field => {
    field.addEventListener('focus', () => {
      field.closest('.form-group').classList.add('focused');
    });
    field.addEventListener('blur', () => {
      field.closest('.form-group').classList.remove('focused');
    });
  });

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('.form-submit');
    const originalText = submitBtn.textContent;

    // Animate submit button
    submitBtn.textContent = 'Enviando...';
    submitBtn.style.opacity = '0.7';
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1800));

    submitBtn.textContent = '✓ Mensagem Enviada!';
    submitBtn.style.opacity = '1';
    submitBtn.style.background = 'linear-gradient(135deg, #2DAF50, #44C767)';

    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.style.background = '';
      submitBtn.disabled = false;
      contactForm.reset();
    }, 3000);
  });
}

// ========== STATS TICKER DUPLICATION ==========
const tickerTrack = document.querySelector('.ticker-track');
if (tickerTrack) {
  const clone = tickerTrack.cloneNode(true);
  tickerTrack.parentElement.appendChild(clone);
}

// ========== FLOATING ELEMENTS MOUSE PARALLAX ==========
document.addEventListener('mousemove', (e) => {
  const moveX = (e.clientX - window.innerWidth / 2) / window.innerWidth;
  const moveY = (e.clientY - window.innerHeight / 2) / window.innerHeight;

  document.querySelectorAll('.shape-1, .shape-2, .shape-3').forEach((el, i) => {
    const depth = (i + 1) * 15;
    el.style.transform = `translate(${moveX * depth}px, ${moveY * depth}px)`;
  });
});

// ========== HERO CONTENT FLOAT ==========
// Logo only shown in loader now

// ========== TEXT SPLIT ANIMATION ==========
function splitTextAnimation() {
  document.querySelectorAll('.split-text').forEach(el => {
    const text = el.textContent;
    el.innerHTML = text.split('').map((char, i) =>
      `<span style="display:inline-block;animation:letterBounce 0.5s ease ${i * 0.03}s both">${char === ' ' ? '&nbsp;' : char}</span>`
    ).join('');
  });
}

const letterStyle = document.createElement('style');
letterStyle.textContent = `
  @keyframes letterBounce {
    from { opacity: 0; transform: translateY(-20px) rotate(-5deg); }
    to { opacity: 1; transform: translateY(0) rotate(0); }
  }
`;
document.head.appendChild(letterStyle);

// ========== CARD GLOW ON HOVER ==========
document.querySelectorAll('.service-card').forEach(card => {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: absolute;
    width: 200px; height: 200px;
    background: radial-gradient(circle, rgba(123,47,190,0.15) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    transform: translate(-50%, -50%);
    transition: left 0.1s, top 0.1s;
    z-index: 0;
  `;
  glow.className = 'card-glow';
  card.appendChild(glow);

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    glow.style.left = (e.clientX - rect.left) + 'px';
    glow.style.top = (e.clientY - rect.top) + 'px';
  });
});

// ========== SCROLL-TRIGGERED COUNTER FOR STATS ==========
const statsEl = document.querySelectorAll('.ticker-number');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const val = el.dataset.count;
      if (val) {
        animateCounter(el, parseInt(val), 2000, el.dataset.suffix || '');
        statsObserver.unobserve(el);
      }
    }
  });
}, { threshold: 0.5 });

statsEl.forEach(el => statsObserver.observe(el));

// ========== SECTION TRANSITION GRADIENTS ==========
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    const visibility = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / window.innerHeight));
    section.style.setProperty('--section-visibility', visibility);
  });
});

// ========== ORBIT DECORATION ==========
function createOrbitAnimation() {
  const heroSection = document.getElementById('hero');
  if (!heroSection) return;

  const orbit = document.createElement('div');
  orbit.style.cssText = `
    position: absolute;
    width: 500px; height: 500px;
    border: 1px solid rgba(123,47,190,0.08);
    border-radius: 50%;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    animation: orbitSpin 40s linear infinite;
    pointer-events: none;
    z-index: 1;
  `;

  const orbitDot = document.createElement('div');
  orbitDot.style.cssText = `
    position: absolute;
    width: 8px; height: 8px;
    background: var(--purple-light);
    border-radius: 50%;
    top: -4px; left: 50%;
    transform: translateX(-50%);
    box-shadow: 0 0 10px var(--purple-light);
  `;
  orbit.appendChild(orbitDot);

  const orbit2 = orbit.cloneNode(true);
  orbit2.style.width = '700px';
  orbit2.style.height = '700px';
  orbit2.style.borderColor = 'rgba(68,199,103,0.06)';
  orbit2.style.animationDuration = '60s';
  orbit2.style.animationDirection = 'reverse';
  const dot2 = orbit2.querySelector('div');
  if (dot2) dot2.style.background = 'var(--green-vivid)';

  heroSection.appendChild(orbit);
  heroSection.appendChild(orbit2);
}

const orbitStyle = document.createElement('style');
orbitStyle.textContent = `
  @keyframes orbitSpin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
`;
document.head.appendChild(orbitStyle);
createOrbitAnimation();

// ========== PORTFOLIO HOVER PULSE ==========
document.querySelectorAll('.portfolio-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s, box-shadow 0.3s';
  });
});

// ========== SOCIAL LINKS BOUNCE ==========
document.querySelectorAll('.social-link').forEach((link, i) => {
  link.addEventListener('mouseenter', () => {
    link.style.transform = 'translateY(-6px) rotate(10deg)';
    link.style.transition = 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)';
  });
  link.addEventListener('mouseleave', () => {
    link.style.transform = 'translateY(0) rotate(0deg)';
  });
});

// ========== GLITCH EFFECT ON BRAND HOVER ==========
const navLogoEl = document.querySelector('.nav-logo');
if (navLogoEl) {
  navLogoEl.addEventListener('mouseenter', () => {
    const txt = navLogoEl.querySelector('.nav-brand-text strong');
    if (txt) {
      txt.style.animation = 'none';
      txt.style.filter = 'drop-shadow(2px 0 0 rgba(192,64,184,0.8)) drop-shadow(-2px 0 0 rgba(68,199,103,0.8))';
      setTimeout(() => { txt.style.filter = ''; }, 300);
    }
  });
}

const glitchStyle = document.createElement('style');
glitchStyle.textContent = `
  @keyframes glitch {
    0% { filter: drop-shadow(0 0 8px rgba(123,47,190,0.5)); transform: scale(1); }
    20% { filter: drop-shadow(3px 0 0 rgba(192,64,184,0.8)) drop-shadow(-3px 0 0 rgba(68,199,103,0.8)); transform: scale(1.08) skew(2deg); }
    40% { filter: drop-shadow(-3px 0 0 rgba(123,47,190,0.8)); transform: scale(1.04) skew(-2deg); }
    60% { filter: drop-shadow(3px 0 0 rgba(68,199,103,0.8)); transform: scale(1.06) skew(1deg); }
    100% { filter: drop-shadow(0 0 14px rgba(68,199,103,0.7)); transform: scale(1); }
  }
`;
document.head.appendChild(glitchStyle);

// ========== INIT ALL ==========
document.addEventListener('DOMContentLoaded', () => {
  // Start all observers
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });

  // Animate nav on load
  const navItems = document.querySelectorAll('.nav-links li');
  navItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, 100 + i * 80);
  });
});

// ========== WHATSAPP FLOATING CTA ==========
const waCTA = document.createElement('a');
waCTA.href = 'https://wa.me/5511999999999?text=Olá! Vi o site da Design Personalizze e gostaria de um orçamento!';
waCTA.target = '_blank';
waCTA.rel = 'noopener';
waCTA.innerHTML = `
  <span style="font-size:26px;line-height:1;">💬</span>
  <span style="font-size:12px;font-weight:700;font-family:var(--font-display)">WhatsApp</span>
`;
waCTA.style.cssText = `
  position: fixed; bottom: 110px; right: 30px; z-index: 4999;
  background: linear-gradient(135deg, #25D366, #128C7E);
  color: white; text-decoration: none; border-radius: 50px;
  padding: 12px 20px; display: flex; align-items: center; gap: 8px;
  box-shadow: 0 6px 24px rgba(37,211,102,0.4);
  transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s;
  animation: waBounce 2s ease-in-out infinite;
`;

const waBounceStyle = document.createElement('style');
waBounceStyle.textContent = `
  @keyframes waBounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
`;
document.head.appendChild(waBounceStyle);

waCTA.addEventListener('mouseenter', () => {
  waCTA.style.transform = 'translateY(-4px) scale(1.05)';
  waCTA.style.boxShadow = '0 12px 36px rgba(37,211,102,0.5)';
  waCTA.style.animation = 'none';
});
waCTA.addEventListener('mouseleave', () => {
  waCTA.style.transform = '';
  waCTA.style.boxShadow = '';
  waCTA.style.animation = 'waBounce 2s ease-in-out infinite';
});

document.body.appendChild(waCTA);