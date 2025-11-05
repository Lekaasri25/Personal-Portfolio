// Hero behavior:
// 1) Show initial full intro "Hello, I'm LEKAASRI." (already visible).
// 2) After a pause, fade that block out.
// 3) Reveal the typing area and type/erase the phrases in a loop.

document.addEventListener('DOMContentLoaded', () => {
  const initial = document.getElementById('initialIntro');
  const typeArea = document.getElementById('typeArea');
  const typedEl = document.getElementById('typed');
  const cursor = document.querySelector('.cursor');

  // Phrases to cycle after the initial intro
  const phrases = [
    'a Computer Science Student',
    'a Tech Explorer',
    'an Aspiring AI Engineer'
  ];

  // Timings
  const SHOW_INITIAL_MS = 1100; // how long initial full intro stays before fade
  const FADE_DURATION_MS = 420; // matches CSS transition
  const TYPING_SPEED = 60;
  const ERASING_SPEED = 35;
  const PAUSE_AFTER_TYPE = 900;
  const PAUSE_AFTER_ERASE = 300;

  // Step 1: after SHOW_INITIAL_MS, fade out the initial intro
  setTimeout(() => {
    initial.classList.add('fade-out');
    // after fade completes, hide initial and show typing area
    setTimeout(() => {
      initial.style.display = 'none';
      typeArea.classList.remove('hidden');
      startTypingLoop();
    }, FADE_DURATION_MS + 60);
  }, SHOW_INITIAL_MS);

  // Typing loop implementation
  function startTypingLoop() {
    let pIndex = 0;
    let chIndex = 0;
    let typing = true;

    function loop() {
      const current = phrases[pIndex];
      if (typing) {
        if (chIndex <= current.length) {
          typedEl.textContent = current.slice(0, chIndex);
          chIndex++;
          setTimeout(loop, TYPING_SPEED);
        } else {
          typing = false;
          setTimeout(loop, PAUSE_AFTER_TYPE);
        }
      } else {
        if (chIndex > 0) {
          chIndex--;
          typedEl.textContent = current.slice(0, chIndex);
          setTimeout(loop, ERASING_SPEED);
        } else {
          typing = true;
          pIndex = (pIndex + 1) % phrases.length;
          setTimeout(loop, PAUSE_AFTER_ERASE);
        }
      }
    }
    // start the loop
    loop();
  }

  // Set year footer
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Animate skill fills when visible
  const skillFills = document.querySelectorAll('.skill-fill');
  function revealSkills(){
    const el = document.getElementById('skills');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      skillFills.forEach(s => {
        const w = s.style.getPropertyValue('--w') || '60%';
        s.style.width = w;
      });
      window.removeEventListener('scroll', revealSkills);
    }
  }
  window.addEventListener('scroll', revealSkills);
  revealSkills(); // try immediately
});