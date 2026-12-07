/* Pandora’s Box: the header on the first screen, the phone menu, and the skip link. */
(() => {
  const header = document.getElementById('siteHeader');
  const wordmark = document.querySelector('.wordmark');
  if (header && wordmark && 'IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      // Keep the name in the bar while it has keyboard focus, so focus is never hidden.
      const lockupFocused = header.querySelector('.lockup') === document.activeElement;
      header.classList.toggle('on-hero', entries[0].isIntersecting && !lockupFocused);
    }, { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` }).observe(wordmark);
  } else if (header) {
    header.classList.remove('on-hero');
  }

  if (header) {
    const button = header.querySelector('.menu-btn');
    const menu = document.getElementById('menu');
    if (button && menu) {
      const isOpen = () => button.getAttribute('aria-expanded') === 'true';
      const set = open => {
        button.setAttribute('aria-expanded', String(open));
        button.textContent = open ? 'Close' : 'Menu';
        menu.hidden = !open;
      };
      button.addEventListener('click', () => set(!isOpen()));
      menu.addEventListener('click', event => { if (event.target.closest('a')) set(false); });
      addEventListener('keydown', event => {
        if (event.key === 'Escape' && isOpen()) {
          set(false);
          button.focus();
        }
      });
      // Close when a tap lands outside the header, or when focus moves on past the menu.
      document.addEventListener('pointerdown', event => {
        if (isOpen() && !header.contains(event.target)) set(false);
      });
      header.addEventListener('focusout', event => {
        if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) set(false);
      });
      matchMedia('(min-width: 940px)').addEventListener('change', event => { if (event.matches) set(false); });
    }
  }

  const skip = document.querySelector('.skip-link');
  if (skip) {
    skip.addEventListener('click', () => {
      const target = document.getElementById(skip.getAttribute('href').slice(1));
      if (!target) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  }
})();
