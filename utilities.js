window.onload = function () {
  // Theme toggle
  const toggleButton = document.getElementById('theme-toggle');

  toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    const isDark = document.body.classList.contains('dark-mode');
    toggleButton.textContent = isDark ? 'light☀️' : 'dark🌙';
    toggleButton.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  });

  // Project carousels // AI helped me organizing this carousel for JS//

  document.querySelectorAll('.project').forEach(card => {
    const slides = card.querySelectorAll('.slide');
    const count = card.querySelector('.slide-count');
    const prevButton = card.querySelector('.prev');
    const nextButton = card.querySelector('.next');
    let current = 0;

    function show(n) {
      current = (n + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.hidden = i !== current;
      });

      count.textContent = `${current + 1} of ${slides.length}`;
    }

    nextButton.addEventListener('click', () => show(current + 1));
    prevButton.addEventListener('click', () => show(current - 1));

    show(0);
  });

  // AI helped me organizing ScrollReveal, I switched #'s and places//
  const sr = ScrollReveal({
    origin: 'bottom',
    distance: '30px',
    duration: 800,
    easing: 'ease-out'
  });

  sr.reveal('#hero', { delay: 200 });
  sr.reveal('h2', { origin: 'left' });
  sr.reveal('#aboutme p', { interval: 150 });
  sr.reveal('#projects article', { interval: 200 });
  sr.reveal('#contact address');
};


