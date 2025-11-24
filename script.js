// ===== TYPING EFFECT HERO =====
const typedText = [
  "Mahasiswa Sistem Informasi",
  "Calon Analis & Pengembang",
  "Universitas Komputama"
];
let typedIndex = 0, charIndex = 0, typingElement = document.getElementById('typed'), typingDelay = 80, erasingDelay = 48, nextDelay = 900;

function type() {
  if (!typingElement) return;
  let currentText = typedText[typedIndex];
  if (charIndex < currentText.length) {
    typingElement.textContent += currentText.charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, nextDelay);
  }
}
function erase() {
  let currentText = typedText[typedIndex];
  if (charIndex > 0) {
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    typedIndex = (typedIndex + 1) % typedText.length;
    setTimeout(type, typingDelay);
  }
}
if (typingElement) type();

// ===== SMOOTH SCROLLING & ACTIVE NAV =====
const navLinks = document.querySelectorAll('.nav-links a');
function setActiveNav() {
  let scrollY = window.scrollY + 100;
  document.querySelectorAll('section').forEach(section => {
    if (section.offsetTop <= scrollY && (section.offsetTop + section.offsetHeight) > scrollY) {
      navLinks.forEach(link => { link.classList.remove('active'); });
      let id = section.getAttribute('id');
      let activeLink = document.querySelector('.nav-links a[href="#' + id + '"]');
      if (activeLink) activeLink.classList.add('active');
    }
  });
}
window.addEventListener('scroll', setActiveNav);

// Smooth scroll on click
navLinks.forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    let targetSection = document.querySelector(this.getAttribute('href'));
    if (targetSection)
      window.scrollTo({top: targetSection.offsetTop - 70, behavior: 'smooth'});
  });
});

// Responsive nav toggle
const navToggle = document.getElementById('navToggle'), navLinksList = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinksList.classList.toggle('open');
  });
  navLinksList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinksList.classList.remove('open'));
  });
}

// ===== AOS ANIMATION ON SCROLL =====
function isInViewport(element) {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  return (rect.top <= window.innerHeight - 140 && rect.bottom >= 60);
}
function animateAOS() {
  document.querySelectorAll('.aos-fade, .aos-up').forEach(el=>{
    if (isInViewport(el)) el.classList.add('aos-animate');
  });
}
window.addEventListener('scroll', animateAOS);
window.addEventListener('DOMContentLoaded', animateAOS);

// ===== PROGRESS BAR DYNAMIC =====
function animateSkills() {
  document.querySelectorAll('.progress').forEach(bar => {
    let value = bar.getAttribute('data-value');
    let progressBar = bar.querySelector('.progress-bar');
    if (isInViewport(bar) && progressBar) {
      progressBar.style.width = value + "%";
    } else if (progressBar) {
      progressBar.style.width = "0%";
    }
  });
}
window.addEventListener('scroll', animateSkills);
window.addEventListener('DOMContentLoaded', animateSkills);

// ===== CONTACT FORM FAKE SUBMIT =====
const form = document.querySelector('.contact-form');
if(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    alert("Terima kasih atas pesan Anda!"); // Ganti dengan logika backend/API sesuai kebutuhan
    form.reset();
  })
}