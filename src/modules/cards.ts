export function initCardVisibility(): void {
  const container = document.getElementById('cardsContainer');
  const section = document.getElementById('stringSection');
  if (!container || !section) return;

  const rail = container.querySelector<HTMLElement>('.timeline-rail');
  const ring = container.querySelector<HTMLElement>('.timeline-ring');

  const cards = Array.from(container.querySelectorAll<HTMLElement>('.card'));
  if (cards.length === 0 || !rail || !ring) return;

  const isMobileMode = window.matchMedia('(max-width: 900px), (hover: none), (pointer: coarse)').matches;

  let activeIndex = 0;
  let lockUntil = 0;
  let sectionInView = false;
  let touchStartY = 0;
  let isScrubbing = false;
  let isWheelLocked = false;
  const maxIndex = cards.length - 1;
  const navLinks = Array.from(document.querySelectorAll<HTMLElement>('.badge-nav[data-card-target]'));
  let navActiveTimeoutId = 0;
  const NAV_ACTIVE_MS = 1600;

  const clearNavActive = () => {
    navLinks.forEach((link) => link.classList.remove('is-current'));
  };

  const flashNavActive = (index: number) => {
    clearNavActive();
    const activeLink = navLinks.find((link) => Number(link.dataset.cardTarget) === index);
    if (!activeLink) return;

    activeLink.classList.add('is-current');
    if (navActiveTimeoutId) {
      window.clearTimeout(navActiveTimeoutId);
    }
    navActiveTimeoutId = window.setTimeout(() => {
      clearNavActive();
      navActiveTimeoutId = 0;
    }, NAV_ACTIVE_MS);
  };

  if (isMobileMode) {
    container.classList.add('cards-mobile');
    cards.forEach((card) => {
      card.classList.remove('is-next', 'is-prev', 'is-far');
      card.classList.add('is-active');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const target = Number(link.dataset.cardTarget);
        if (Number.isNaN(target)) return;

        event.preventDefault();
        flashNavActive(target);

        const targetCard = cards[target];
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    return;
  }

  const setRingProgress = (index: number) => {
    const progress = maxIndex === 0 ? 0 : (index / maxIndex) * 100;
    container.style.setProperty('--ring-progress', `${progress}%`);
  };

  const isCardsCentered = () => {
    const rect = container.getBoundingClientRect();
    const viewportCenterY = window.innerHeight / 2;
    const containerCenterY = rect.top + rect.height / 2;
    const threshold = Math.max(70, window.innerHeight * 0.08);
    return Math.abs(containerCenterY - viewportCenterY) <= threshold;
  };

  const isInLockZone = () => {
    const rect = section.getBoundingClientRect();
    const topGate = window.innerHeight * 0.85;
    const bottomGate = window.innerHeight * 0.15;
    return rect.top <= topGate && rect.bottom >= bottomGate;
  };

  const snapCardsToCenter = () => {
    const rect = container.getBoundingClientRect();
    const targetY = window.scrollY + rect.top + rect.height / 2 - window.innerHeight / 2;
    window.scrollTo({ top: targetY, behavior: 'auto' });
  };

  const paintCards = (index: number) => {
    cards.forEach((card, i) => {
      card.classList.remove('is-active', 'is-next', 'is-prev', 'is-far');
      if (i === index) {
        card.classList.add('is-active');
      } else if (i === index + 1) {
        card.classList.add('is-next');
      } else if (i === index - 1) {
        card.classList.add('is-prev');
      } else {
        card.classList.add('is-far');
      }
    });
    setRingProgress(index);
  };

  const indexFromClientX = (clientX: number) => {
    const rect = rail.getBoundingClientRect();
    if (rect.width <= 0) return activeIndex;

    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return Math.round(ratio * maxIndex);
  };

  const navigate = (direction: number ) => {
    const now = Date.now();
    if (now < lockUntil) return false;

    const nextIndex = Math.max(0, Math.min(maxIndex, activeIndex + direction));
    if (nextIndex === activeIndex) return false;

    activeIndex = nextIndex;
    paintCards(activeIndex);
    lockUntil = now + 420;
    return true;
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        sectionInView = entry.isIntersecting;
        if (!sectionInView) {
          isWheelLocked = false;
        }
      });
    },
    { threshold: 0.45 }
  );

  sectionObserver.observe(section);

  window.addEventListener(
    'wheel',
    (event) => {
      if (!sectionInView || isScrubbing || Math.abs(event.deltaY) < 12) return;

      const direction = event.deltaY > 0 ? 1 : -1;
      const atLowerBound = direction > 0 && activeIndex === maxIndex;
      const atUpperBound = direction < 0 && activeIndex === 0;
      const isCoolingDown = Date.now() < lockUntil;

      // Hard guard: while moving down inside the cards zone, page scroll is blocked
      // until all cards are exhausted.
      if (direction > 0 && isInLockZone() && activeIndex < maxIndex) {
        if (!isWheelLocked) {
          isWheelLocked = true;
          if (!isCardsCentered()) {
            snapCardsToCenter();
          }
        }
        event.preventDefault();
        navigate(direction);
        return;
      }

      if (!isWheelLocked) {
        if (!isCardsCentered()) return;
        isWheelLocked = true;
        snapCardsToCenter();
      }

      const releaseLock = (direction > 0 && atLowerBound) || (direction < 0 && atUpperBound);
      if (releaseLock && !isCoolingDown) {
        isWheelLocked = false;
        return;
      }

      event.preventDefault();
      navigate(direction);
    },
    { passive: false }
  );

  section.addEventListener('touchstart', (event) => {
    touchStartY = event.touches[0]?.clientY ?? 0;
  });

  section.addEventListener('touchend', (event) => {
    if (isScrubbing || !isCardsCentered()) return;
    const endY = event.changedTouches[0]?.clientY ?? 0;
    const delta = touchStartY - endY;
    if (Math.abs(delta) < 45) return;
    navigate(delta > 0 ? 1 : -1);
  });

  const setIndexFromPointer = (clientX: number) => {
    const nextIndex = indexFromClientX(clientX);
    if (nextIndex !== activeIndex) {
      activeIndex = nextIndex;
      paintCards(activeIndex);
    }
  };

  ring.addEventListener('pointerdown', (event) => {
    isScrubbing = true;
    container.classList.add('is-scrubbing');
    ring.setPointerCapture(event.pointerId);
    setIndexFromPointer(event.clientX);
    event.preventDefault();
  });

  ring.addEventListener('pointermove', (event) => {
    if (!isScrubbing) return;
    setIndexFromPointer(event.clientX);
    event.preventDefault();
  });

  ring.addEventListener('pointerup', (event) => {
    if (!isScrubbing) return;
    setIndexFromPointer(event.clientX);
    isScrubbing = false;
    container.classList.remove('is-scrubbing');
    lockUntil = Date.now() + 120;
    ring.releasePointerCapture(event.pointerId);
  });

  ring.addEventListener('pointercancel', () => {
    isScrubbing = false;
    container.classList.remove('is-scrubbing');
  });

  rail.addEventListener('click', (event) => {
    if (isScrubbing) return;
    setIndexFromPointer(event.clientX);
    lockUntil = Date.now() + 120;
  });

  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if (i === activeIndex) return;
      activeIndex = i;
      paintCards(activeIndex);
      lockUntil = Date.now() + 250;
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = Number(link.dataset.cardTarget);
      if (Number.isNaN(target)) return;

      event.preventDefault();

      activeIndex = Math.max(0, Math.min(maxIndex, target));
      paintCards(activeIndex);
      flashNavActive(activeIndex);
      lockUntil = Date.now() + 180;
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  paintCards(activeIndex);
}

export function initCardHoverGlow(): void {
  const cards = document.querySelectorAll<HTMLElement>('.card');
  const supportsPrecisePointer = window.matchMedia('(pointer:fine)').matches;
  if (cards.length === 0 || !supportsPrecisePointer) return;

  let hoverCount = 0;

  cards.forEach((card) => {
    let rafId = 0;
    let lastX = 50;
    let lastY = 50;

    const paint = () => {
      card.style.background = `radial-gradient(ellipse at ${lastX}% ${lastY}%, rgba(255,255,255,0.42), rgba(220,198,170,0.88) 70%)`;
      rafId = 0;
    };

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      lastX = ((e.clientX - rect.left) / card.offsetWidth) * 100;
      lastY = ((e.clientY - rect.top) / card.offsetHeight) * 100;
      if (!rafId) {
        rafId = requestAnimationFrame(paint);
      }
    });

    card.addEventListener('mouseleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      card.style.background = '';

      hoverCount = Math.max(0, hoverCount - 1);
      if (hoverCount === 0) {
        document.body.classList.remove('card-hover');
      }
    });

    card.addEventListener('mouseenter', () => {
      hoverCount += 1;
      document.body.classList.add('card-hover');
    });
  });
}
