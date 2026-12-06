const modal = document.getElementById('surpriseModal');
const surpriseBtn = document.getElementById('surpriseBtn');
const closeModal = document.getElementById('closeModal');
const confettiLayer = document.getElementById('confettiLayer');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lastFocusedElement = null;

const todayDate = document.getElementById('todayDate');
const now = new Date();
const birthdayDate = new Date(2008, now.getMonth(), now.getDate());
const localDate = new Date(birthdayDate.getTime() - birthdayDate.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
todayDate.dateTime = localDate;
todayDate.textContent = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
}).format(birthdayDate);

function playFaahSound() {
  // A short, silly "faah" style sound made in-browser (no audio file needed).
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(420, now);
    oscillator.frequency.exponentialRampToValueAtTime(105, now + 0.48);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(260, now + 0.5);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.54);
    oscillator.onended = () => ctx.close();
  } catch (error) {
    // Sound is optional; the surprise still works if audio is unavailable.
  }
}

function celebrate() {
  if (reducedMotion.matches) return;

  const symbols = ['🎉', '💖', '✨', '🎈', '🌸'];
  const pieceCount = window.matchMedia('(max-width: 600px)').matches ? 32 : 55;
  for (let i = 0; i < pieceCount; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.animationDelay = Math.random() * 1.2 + 's';
    piece.style.fontSize = (14 + Math.random() * 16) + 'px';
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

function openModal() {
  lastFocusedElement = document.activeElement;
  modal.classList.add('show');
  document.body.classList.add('modal-open');
  closeModal.focus();
}

function hideModal() {
  if (!modal.classList.contains('show')) return;
  modal.classList.remove('show');
  document.body.classList.remove('modal-open');
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

surpriseBtn.addEventListener('click', () => {
  openModal();
  playFaahSound();
  celebrate();
});
closeModal.addEventListener('click', hideModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) hideModal();
});
document.addEventListener('keydown', (event) => {
  if (!modal.classList.contains('show')) return;

  if (event.key === 'Escape') {
    hideModal();
    return;
  }

  if (event.key === 'Tab') {
    const focusable = [...modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter((element) => !element.hasAttribute('disabled'));
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

