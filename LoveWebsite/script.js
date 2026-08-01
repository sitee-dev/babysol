const pageLoader = document.getElementById('pageLoader');
const openHeartBtn = document.getElementById('openHeartBtn');
const storySection = document.getElementById('story');
const mainContent = document.getElementById('mainContent');
const passwordModal = document.getElementById('passwordModal');
const passwordInput = document.getElementById('passwordInput');
const passwordSubmit = document.getElementById('passwordSubmit');
const passwordError = document.getElementById('passwordError');
const countdownLock = document.getElementById('countdownLock');
const countdownDays = document.getElementById('countdownDays');
const countdownHours = document.getElementById('countdownHours');
const countdownMinutes = document.getElementById('countdownMinutes');
const countdownSeconds = document.getElementById('countdownSeconds');
const quoteBtn = document.getElementById('quoteBtn');
const quoteText = document.getElementById('quoteText');
const wishInput = document.getElementById('wishInput');
const wishSubmit = document.getElementById('wishSubmit');
const wishError = document.getElementById('wishError');
const wishCards = document.getElementById('wishCards');
const galleryButtons = document.querySelectorAll('.gallery-card');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const readLetterBtn = document.getElementById('readLetterBtn');
const letterBody = document.getElementById('letterBody');
const loveHeartBtn = document.getElementById('loveHeartBtn');
const loveClicksEl = document.getElementById('loveClicks');
const loveMessage = document.getElementById('loveMessage');
const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseCard = document.getElementById('surpriseCard');
const musicBtn = document.getElementById('musicBtn');
const musicControl = document.getElementById('musicControl');
const bgMusic = document.getElementById('bgMusic');
const backToTop = document.getElementById('backToTop');
const reveals = document.querySelectorAll('.reveal');
const timeTogetherEl = document.getElementById('timeTogether');
const anniversaryCounterEl = document.getElementById('anniversaryCounter');
let loveClicks = 0;
const loveMessages = [
  'You are my favorite hello.',
  'My heart smiles because of you.',
  'Every click is a little love note.',
  'Thank you for being my magic.',
  'You make ordinary days unforgettable.',
];

const anniversaryDate = new Date('2026-03-03T17:00:00');
const openPassword = '030426';
const birthdayMonth = 8;
const birthdayDay = 1;
const wishStorageKey = 'everglowWishNotes';
const unlockDate = new Date(Date.now() + 30 * 1000);
const testUnlock = true;

window.addEventListener('load', () => {
  setTimeout(() => {
    pageLoader.style.opacity = '0';
    pageLoader.style.visibility = 'hidden';
  }, 2400);
  updateCountdown();
  animateReveals();
  console.log('Page loaded — elements:', {
    openHeartBtn: !!openHeartBtn,
    passwordInput: !!passwordInput,
    passwordSubmit: !!passwordSubmit,
    mainContent: !!mainContent,
  });
  loadWishCards();
  updateCounters();

  // countdown removed — allow normal open flow
});

openHeartBtn.addEventListener('click', () => {
  if (Date.now() < unlockDate.getTime()) {
    passwordModal.classList.add('active');
    passwordModal.setAttribute('aria-hidden', 'false');
    passwordInput.focus();
    return;
  }

  if (!mainContent.classList.contains('visible')) {
    passwordModal.classList.add('active');
    passwordModal.setAttribute('aria-hidden', 'false');
    passwordInput.focus();
  } else {
    storySection.scrollIntoView({ behavior: 'smooth' });
  }
});

passwordSubmit.addEventListener('click', submitPassword);
passwordInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    submitPassword();
  }
});
wishSubmit.addEventListener('click', submitWish);
if (quoteBtn) quoteBtn.addEventListener('click', showQuote);

function submitPassword() {
  const value = passwordInput.value.trim();
  console.log('submitPassword called, value:', value);
  if (value.toLowerCase() === openPassword.toLowerCase()) {
    passwordModal.classList.remove('active');
    passwordModal.setAttribute('aria-hidden', 'true');
    passwordError.textContent = '';
    passwordInput.value = '';
    unlockPage();
    console.log('Password correct — mainContent visible added');
    animateReveals();
    setTimeout(() => {
      storySection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  } else {
    passwordError.textContent = 'The code is not correct yet — try again.';
    console.log('Password incorrect, expected:', openPassword, 'got:', value);
    passwordInput.focus();
  }
}

function submitWish() {
  const message = wishInput.value.trim();
  if (!message) {
    wishError.textContent = 'Write something sweet before sending.';
    wishInput.focus();
    return;
  }
  addWishCard(message);
  saveWishCards();
  wishInput.value = '';
  wishError.textContent = '';
}

function showQuote() {
  const quotes = [
    'You are my favorite story, written in the stars just for us.',
    'Every moment with you feels like a beautiful dream come true.',
    'Your smile is my favorite sunrise.',
    'Being with you turns the ordinary into something magical.',
    'I love you more every day, in every way.'
  ];
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.textContent = quote;
}

function celebrationBurst() {
  const total = 24;
  for (let i = 0; i < total; i += 1) {
    const confetti = document.createElement('span');
    confetti.className = 'confetti-dot';
    document.body.appendChild(confetti);
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.top = `-4vh`;
    confetti.style.background = `hsl(${Math.random() * 360}, 80%, 70%)`;
    const fall = Math.random() * 2 + 2;
    confetti.style.animation = `fall ${fall}s ease-out forwards ${Math.random() * 0.4}s`;
    setTimeout(() => confetti.remove(), (fall + 0.5) * 1000);
  }
}

function addWishCard(message) {
  const card = document.createElement('div');
  card.className = 'wish-card reveal visible';
  card.innerHTML = `<p>${message.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`;
  wishCards.prepend(card);
}

function saveWishCards() {
  const cards = Array.from(wishCards.querySelectorAll('.wish-card')).map((card) => card.textContent.trim());
  localStorage.setItem(wishStorageKey, JSON.stringify(cards));
}

function loadWishCards() {
  const stored = localStorage.getItem(wishStorageKey);
  if (!stored) return;
  try {
    const cards = JSON.parse(stored);
    cards.reverse().forEach((message) => addWishCard(message));
  } catch (error) {
    console.warn('Unable to load wish cards', error);
  }
}

galleryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const src = button.dataset.src;
    const caption = button.querySelector('.gallery-caption')?.textContent || 'A beautiful memory for us.';
    lightboxImage.src = src;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
}

readLetterBtn.addEventListener('click', () => {
  if (!letterBody.classList.contains('open')) {
    letterBody.classList.add('open');
    readLetterBtn.textContent = 'Close My Letter 💌';
  } else {
    letterBody.classList.remove('open');
    readLetterBtn.textContent = 'Read My Letter 💗';
  }
});

loveHeartBtn.addEventListener('click', () => {
  loveClicks += 1;
  loveClicksEl.textContent = loveClicks;
  loveMessage.textContent = loveMessages[loveClicks % loveMessages.length];
  heartBurst();
});

surpriseBtn.addEventListener('click', () => {
  surpriseCard.classList.add('active');
  celebrationBurst();
  surpriseCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

if (musicBtn && musicControl && bgMusic) {
  musicBtn.addEventListener('click', () => {
    if (!bgMusic.src) return;
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
      musicBtn.textContent = '⏸️';
      musicControl.querySelector('span').textContent = 'Pause music';
    } else {
      bgMusic.pause();
      musicBtn.textContent = '🎵';
      musicControl.querySelector('span').textContent = 'Play music';
    }
  });
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function updateCountdown() {
  const now = Date.now();
  const diff = unlockDate.getTime() - now;

  if (diff <= 0) {
    unlockPage();
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownDays.textContent = String(days).padStart(2, '0');
  countdownHours.textContent = String(hours).padStart(2, '0');
  countdownMinutes.textContent = String(minutes).padStart(2, '0');
  countdownSeconds.textContent = String(seconds).padStart(2, '0');
  setTimeout(updateCountdown, 1000);
}

function unlockPage() {
  if (countdownLock) {
    countdownLock.style.display = 'none';
  }
  mainContent.classList.add('visible');
  mainContent.style.opacity = '1';
  mainContent.style.visibility = 'visible';
  mainContent.style.pointerEvents = 'auto';
}

function animateReveals() {
  const observer = new IntersectionObserver(
    (items) => {
      items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.add('visible');
          observer.unobserve(item.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  reveals.forEach((reveal) => observer.observe(reveal));
}

function heartBurst() {
  const count = 8;
  for (let i = 0; i < count; i += 1) {
    const spark = document.createElement('span');
    spark.className = 'heart-spark';
    document.body.appendChild(spark);
    const x = window.innerWidth / 2 + (Math.random() - 0.5) * 260;
    const y = window.innerHeight / 2 + (Math.random() - 0.5) * 260;
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.transform = `scale(${0.8 + Math.random() * 0.7})`;
    requestAnimationFrame(() => {
      spark.style.opacity = '0';
      spark.style.transform = `translate(${(Math.random() - 0.5) * 220}px, ${(Math.random() - 0.5) * 220}px) scale(0.2)`;
    });
    setTimeout(() => spark.remove(), 900);
  }
}

function updateCounters() {
  const now = new Date();
  const diff = now - anniversaryDate;
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((diff / (1000 * 60)) % 60));

  if (timeTogetherEl) {
    timeTogetherEl.textContent = `${days}d ${hours}h ${minutes}m`;
  }
  if (anniversaryCounterEl) {
    anniversaryCounterEl.textContent = `${days} days`;
  }
}

setInterval(() => {
  updateCounters();
}, 60000);


const heartStyles = document.createElement('style');
heartStyles.textContent = `
.heart-spark {
  position: fixed;
  width: 24px;
  height: 24px;
  pointer-events: none;
  z-index: 999;
  opacity: 1;
  background: radial-gradient(circle at 30% 30%, #ff91c0, #ff4d8e 55%);
  clip-path: polygon(50% 0%, 61% 13%, 75% 14%, 83% 27%, 84% 40%, 74% 53%, 50% 71%, 26% 52%, 14% 38%, 15% 24%, 25% 13%, 38% 11%);
  transition: transform 0.9s ease, opacity 0.9s ease;
}
`;
document.head.appendChild(heartStyles);

window.addEventListener('scroll', () => {
  if (window.scrollY > 260) {
    backToTop.style.opacity = '1';
    backToTop.style.pointerEvents = 'auto';
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.pointerEvents = 'none';
  }
});

if (!bgMusic && musicControl) {
  musicControl.style.display = 'none';
}

// Reveal top-of-page items after load
setTimeout(() => {
  document.querySelectorAll('.hero-copy, .hero-card').forEach((item) => item.classList.add('visible'));
}, 300);