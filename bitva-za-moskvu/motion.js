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
      .from('.hero-image', { scale: 1.04, duration: 1.5, clearProps: 'transform' })
      .from('.hero h1 span', { y: 17, opacity: 0.62, duration: 0.73, stagger: 0.13, clearProps: 'all' }, 0)
      .from('.hero-lede, .hero-actions', { y: 10, opacity: 0.74, duration: 0.55, stagger: 0.1, clearProps: 'all' }, 0.29);

    for (const section of document.querySelectorAll('main .section')) {
      const headings = section.querySelectorAll('h2, .section-head > p, .atlas-layout, .film-frame');
      gsap.from(headings, {
        y: 15, opacity: 0.72, duration: 0.56, stagger: 0.08, clearProps: 'all',
        scrollTrigger: { trigger: section, start: 'top 88%', once: true }
      });
    }

    const geography = document.querySelector('.map-geography');
    const camera = geography.querySelector('.atlas-camera');
    const markers = geography.querySelector('.map-markers');
    const terrain = camera.querySelector('.atlas-terrain');
    const start = { x: 182, y: 15, w: 143, h: 57 };
    const settled = { x: 213.65, y: 33.45, w: 5.2, h: 2.76 };
    const cameraPath = { progress: 0 };
    const draw = () => {
      const t = cameraPath.progress;
      const lerp = (a, b) => a + (b - a) * t;
      const w = start.w * (settled.w / start.w) ** t;
      const h = start.h * (settled.h / start.h) ** t;
      const moscow = { x: 217.617, y: 34.245 };
      const x = moscow.x - w * lerp((moscow.x - start.x) / start.w, (moscow.x - settled.x) / settled.w);
      const y = moscow.y - h * lerp((moscow.y - start.y) / start.h, (moscow.y - settled.y) / settled.h);
      camera.setAttribute('viewBox', [x, y, w, h].map(value => Number(value.toFixed(5))).join(' '));
    };
    const fit = gsap.timeline({ paused: true, onUpdate: draw });
    gsap.set(markers, { opacity: 0 });
    gsap.set(terrain, { opacity: 0 });
    draw();
    fit.to(cameraPath, { progress: 1, duration: 3.72, ease: 'sine.inOut' }, 0)
      .to(terrain, { opacity: 1, duration: 1.05, ease: 'sine.inOut' }, 2.45)
      .to(markers, { opacity: 1, duration: .38, ease: 'power2.out' }, 3.52);
    ScrollTrigger.create({ trigger: geography, start: 'top 80%', once: true, onEnter: () => fit.play() });
    const finishZoom = () => fit.progress(1).pause();
    geography.addEventListener('focusin', finishZoom);
    document.querySelector('#dates').addEventListener('pointerdown', finishZoom);
    document.querySelector('.atlas-story').addEventListener('pointerdown', finishZoom);
    for (const button of markers.querySelectorAll('button')) button.addEventListener('click', finishZoom);

    const flyby = document.querySelector('.flyby');
    const context = flyby.getContext('2d');
    const frames = new Image();
    frames.src = 'assets/mig-flyby.webp';
    const playhead = { frame: 0 };
    const flight = gsap.to(playhead, {
      frame: 47, duration: 2.7, ease: 'none', paused: true,
      onUpdate() {
        if (!context || !frames.naturalWidth) return;
        const i = Math.round(playhead.frame);
        context.clearRect(0, 0, 640, 360);
        context.globalAlpha = Math.min(1, i / 4, (47 - i) / 8);
        context.drawImage(frames, (i % 6) * 640, Math.floor(i / 6) * 360,
          640, 360, 0, 0, 640, 360);
      },
      onComplete() { flyby.style.visibility = 'hidden'; }
    });
    let pending = false;
    function launchFlight() {
      if (!context || !frames.naturalWidth) return;
      pending = false;
      flyby.style.visibility = 'visible';
      flight.restart();
    }
    const flightTrigger = ScrollTrigger.create({
      trigger: '#timeline', start: 'top 75%', end: 'top top',
      onEnter() { pending = true; launchFlight(); },
      onLeaveBack() { pending = false; flight.pause(); flyby.style.visibility = 'hidden'; },
      onLeave() { pending = false; }
    });
    frames.onload = () => { if (pending && flightTrigger.isActive) launchFlight(); };

    const archive = document.querySelector('.family');
    const windowEl = archive.querySelector('.family-window');
    const track = archive.querySelector('.family-track');
    const archiveMotion = gsap.matchMedia();
    archiveMotion.add('(min-width: 920px) and (min-height: 760px) and (hover: hover) and (pointer: fine)', () => {
      archive.classList.add('is-horizontal');
      const distance = () => track.scrollWidth - windowEl.clientWidth;
      const slide = gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: archive, start: 'top top', end: () => '+=' + distance(), scrub: true, pin: true, invalidateOnRefresh: true }
      });
      const bringIntoView = event => {
        const card = event.target.closest('.family-track > div');
        if (!card) return;
        const boundary = windowEl.getBoundingClientRect();
        const focused = event.target.getBoundingClientRect();
        if (focused.left >= boundary.left && focused.right <= boundary.right) return;
        window.scrollTo(0, slide.scrollTrigger.start + Math.min(card.offsetLeft, distance()));
      };
      track.addEventListener('focusin', bringIntoView);
      return () => {
        track.removeEventListener('focusin', bringIntoView);
        archive.classList.remove('is-horizontal');
      };
    });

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
      camera.setAttribute('viewBox', '213.65 33.45 5.2 2.76');
      archiveMotion.revert();
      frames.onload = null;
      flyby.style.visibility = 'hidden';
      geography.removeEventListener('focusin', finishZoom);
      document.querySelector('#dates').removeEventListener('pointerdown', finishZoom);
      document.querySelector('.atlas-story').removeEventListener('pointerdown', finishZoom);
      for (const button of markers.querySelectorAll('button')) button.removeEventListener('click', finishZoom);
      observer.disconnect();
      if (lenis) {
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
    };
  });
}
