import { animate, inView } from 'motion';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const ease = [0.22, 1, 0.36, 1] as const;

if (!reduceMotion.matches) {
  const header = document.querySelector<HTMLElement>('.site-header');

  if (header) {
    animate(header, { opacity: [0, 1], y: [-12, 0] }, { duration: 0.45, ease });
  }

  inView(
    '[data-reveal]',
    (element) => {
      if (element.getAttribute('data-motion-revealed') === 'true') return;

      element.setAttribute('data-motion-revealed', 'true');
      animate(
        element,
        { opacity: [0, 1], y: [24, 0] },
        { duration: 0.55, ease },
      );
    },
    { amount: 0.15, margin: '0px 0px -8% 0px' },
  );

  document.querySelectorAll<HTMLElement>('.button, .availability').forEach((element) => {
    element.addEventListener('pointerenter', () => {
      animate(element, { y: -2 }, { duration: 0.18, ease: 'easeOut' });
    });

    element.addEventListener('pointerleave', () => {
      animate(element, { y: 0 }, { duration: 0.18, ease: 'easeOut' });
    });
  });

  document.querySelectorAll<HTMLElement>('.project-card').forEach((element) => {
    element.addEventListener('pointerenter', () => {
      animate(element, { scale: 1.01, y: -4 }, { duration: 0.22, ease: 'easeOut' });
    });

    element.addEventListener('pointerleave', () => {
      animate(element, { scale: 1, y: 0 }, { duration: 0.22, ease: 'easeOut' });
    });
  });
}
