(() => {
  // Never leave the hero invisible, even if a browser throttles the entrance animation.
  setTimeout(() => document.documentElement.classList.add('ready'), 2000);

  const nav = document.getElementById('nav');
  const links = [...nav.querySelectorAll('nav a')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));

  // Nav: solid once you leave the hero, dark over the dark sections, highlight the current section.
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('solid', y > 40);
    let current = null;
    for (const s of sections) if (s.getBoundingClientRect().top < 120) current = s;
    links.forEach(a => a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id));
    const overDark = current && current.id === 'let-go' && current.getBoundingClientRect().bottom > 64;
    nav.classList.toggle('dark', !!overDark);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal blocks as they scroll into view.
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // The let-go piece loads only when asked, so it isn't animating off-screen,
  // and so a stray touch while scrolling on a phone never gets caught by it.
  const start = document.getElementById('letgoStart');
  const frame = document.getElementById('letgoFrame');
  start.addEventListener('click', () => {
    const small = matchMedia('(max-width: 640px)').matches;
    if (small) { location.href = 'let-go.html'; return; } // full screen is kinder on a phone
    const f = document.createElement('iframe');
    f.src = 'let-go.html';
    f.title = 'Let go: an interactive note';
    frame.replaceChildren(f);
    f.addEventListener('load', () => f.focus());
  });
})();
