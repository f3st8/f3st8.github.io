'use strict';

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const motion = gsap.matchMedia();

  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = window.Lenis ? new Lenis({ duration: 0.9, smoothWheel: true, syncTouch: false }) : null;
    const tick = time => lenis.raf(time * 1000);

    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
    }

    gsap.timeline({ defaults: { ease: 'power2.out' } })
      .from('.hero-image', { scale: 1.055, duration: 1.5, clearProps: 'transform' })
      .from('.hero h1 span', { y: 17, opacity: 0.62, duration: 0.73, stagger: 0.13, clearProps: 'all' }, 0)
      .from('.hero-lede, .hero-actions', { y: 10, opacity: 0.74, duration: 0.55, stagger: 0.1, clearProps: 'all' }, 0.29);

    for (const section of document.querySelectorAll('main .section')) {
      const headings = section.querySelectorAll('h2, .section-head > p, .atlas-layout, .film-frame');
      gsap.from(headings, {
        y: 15, opacity: 0.72, duration: 0.56, stagger: 0.08, clearProps: 'all',
        scrollTrigger: { trigger: section, start: 'top 88%', once: true }
      });
    }

    const flight = document.querySelector('.flight-band');
    const sky = flight?.querySelector('.flight-sky');
    let flightFrame = 0;
    const clampProgress = gsap.utils.clamp(0, 1);
    const aircraft = sky ? [...sky.querySelectorAll('.flight-plane')].map(plane => ({
      plane,
      x: gsap.quickSetter(plane, 'x', 'px'),
      y: gsap.quickSetter(plane, 'y', 'px'),
      rotation: gsap.quickSetter(plane, 'rotation', 'deg'),
      opacity: gsap.quickSetter(plane, 'opacity')
    })) : [];

    function paintFlight() {
      flightFrame = 0;
      const viewport = window.innerHeight;
      const frame = flight.getBoundingClientRect();
      const elapsed = (viewport * 0.91 - frame.top) / (viewport * 0.76 + frame.height);
      aircraft.forEach((plane, index) => {
        const progress = clampProgress((elapsed - index * 0.10) / 0.9);
        const startX = -sky.clientWidth * (0.66 - index * 0.1) - plane.plane.offsetWidth;
        const endX = sky.clientWidth * (0.56 + index * 0.17);
        plane.x(startX + (endX - startX) * progress);
        plane.y(24 - 54 * progress);
        plane.rotation(63 + 14 * progress);
        plane.opacity(Math.min(1, progress * 8, (1 - progress) * 8) * (index ? 0.72 : 1));
      });
    }

    function queueFlight() {
      if (!flightFrame) flightFrame = window.requestAnimationFrame(paintFlight);
    }

    if (sky) {
      paintFlight();
      window.addEventListener('scroll', queueFlight, { passive: true });
      window.addEventListener('resize', queueFlight);
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh, { once: true });
    const pauseOnDialog = () => {
      if (!lenis) return;
      if (document.querySelector('dialog[open]')) lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(pauseOnDialog);
    const dialog = document.querySelector('dialog');
    if (dialog) observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
    return () => {
      window.removeEventListener('load', refresh);
      window.removeEventListener('scroll', queueFlight);
      window.removeEventListener('resize', queueFlight);
      if (flightFrame) window.cancelAnimationFrame(flightFrame);
      aircraft.forEach(({ plane }) => { plane.removeAttribute('style'); });
      observer.disconnect();
      if (lenis) {
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
    };
  });
}
