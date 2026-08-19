// Terminal typing effect
const typedEl = document.getElementById('typed');
const outEl = document.getElementById('typed-out');
const command = 'whoami';
const output = '→ zack — Linux, Docker, systemd va ESP32 bilan ishlayman';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeText(el, text, speed, done){
  if(prefersReduced){
    el.textContent = text;
    if(done) done();
    return;
  }
  let i = 0;
  const timer = setInterval(() => {
    el.textContent = text.slice(0, i + 1);
    i++;
    if(i >= text.length){
      clearInterval(timer);
      if(done) done();
    }
  }, speed);
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    typeText(typedEl, command, 90, () => {
      setTimeout(() => {
        typeText(outEl, output, 18);
      }, 250);
    });
  }, 400);
});

// Scroll reveal for sections
const revealTargets = document.querySelectorAll('.section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.animation = 'rise .6s ease both';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});


// Backend API manzili
const API_URL = "http://localhost:5001/api/projects";

const statusLabels = {
  active: "active (running)",
  progress: "activating"
};

async function loadProjects() {
  const listEl = document.getElementById('unit-list');
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Server xatosi");
    const projects = await response.json();

    listEl.innerHTML = "";  // "yuklanmoqda" xabarini tozalash

    projects.forEach((project, index) => {
      const stateLabel = statusLabels[project.status] || project.status;
      const dotClass = project.status === "active" ? "active" : "progress";

      const article = document.createElement("article");
      article.className = "unit";
      article.style.animationDelay = `${index * 0.1}s`;
      article.innerHTML = `
        <div class="unit-head">
          <span class="unit-dot ${dotClass}"></span>
          <span class="unit-name">${project.name}</span>
          <span class="unit-state">${stateLabel}</span>
        </div>
        <p class="unit-desc">${project.description}</p>
        <div class="unit-meta">
          <span>Stack: ${project.stack}</span>
        </div>
      `;
      listEl.appendChild(article);
    });
  } catch (error) {
    listEl.innerHTML = `<p class="loading-msg">Loyihalarni yuklab bo'lmadi. Backend ishlab turganini tekshiring.</p>`;
    console.error("API xatosi:", error);
  }
}

window.addEventListener('DOMContentLoaded', loadProjects);

const CONTACT_API_URL = "http://localhost:5001/api/contact";

const contactForm = document.getElementById('contact-form');
const cfStatus = document.getElementById('cf-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('cf-name').value;
    const email = document.getElementById('cf-email').value;
    const message = document.getElementById('cf-message').value;

    cfStatus.textContent = "Yuborilmoqda...";
    cfStatus.className = "cf-status";

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      });

      if (!response.ok) throw new Error("Server xatosi");

      cfStatus.textContent = "✓ Xabar yuborildi, rahmat!";
      cfStatus.className = "cf-status success";
      contactForm.reset();
    } catch (error) {
      cfStatus.textContent = "✗ Xabar yuborilmadi. Qaytadan urinib ko'ring.";
      cfStatus.className = "cf-status error";
      console.error("Kontakt xatosi:", error);
    }
  });
}

