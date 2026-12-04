import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const easing = (time: number) => 1 - 2 ** (-10 * time);
const duration = 1.05;

const lenis = new Lenis({
  autoRaf: true,
  respectReducedMotion: false,
  duration,
  easing,
  stopInertiaOnNavigate: true,
});

const scrollToHash = (hash: string) => {
  const targetId = decodeURIComponent(hash.slice(1));
  const target = document.getElementById(targetId);

  if (target) {
    lenis.scrollTo(target, { duration, easing });
  }
};

document.addEventListener('click', (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    !(event.target instanceof Element)
  ) {
    return;
  }

  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

  const url = new URL(link.href, window.location.href);
  if (
    url.origin !== window.location.origin ||
    url.pathname !== window.location.pathname ||
    url.search !== window.location.search ||
    !url.hash
  ) {
    return;
  }

  const targetId = decodeURIComponent(url.hash.slice(1));
  if (!document.getElementById(targetId)) return;

  event.preventDefault();
  window.history.pushState(null, '', url.hash);
  scrollToHash(url.hash);
});

window.addEventListener('popstate', () => {
  if (window.location.hash) {
    scrollToHash(window.location.hash);
  }
});

