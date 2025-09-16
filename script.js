// Global (brief, purposeful)
let clicks = 0;

// toggle mobile menu (demonstrates DOM manipulation + scope)
const menuToggle = document.getElementById('menuToggle');
menuToggle?.addEventListener('click', () => {
  const nav = document.querySelector('.nav');
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  nav?.classList.toggle('open'); // CSS .open shows nav on mobile
});

// Function with params + return (demonstrates scope)
function incrementCounter(by = 1) {
  let local = by;      // local variable
  clicks += local;     // global variable
  return clicks;       // return value
}

// Example usage: trigger a CSS animation by toggling a class
const heroBtn = document.getElementById('heroBtn');
heroBtn?.addEventListener('click', () => {
  const feature = document.querySelector('.features');
  feature?.classList.add('pulse');
  setTimeout(()=> feature?.classList.remove('pulse'), 700);
  console.log('clicks =', incrementCounter(1));
});
