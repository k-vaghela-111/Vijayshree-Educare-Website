/**
 * Vijayshree Educare Private Limited
 * Smooth scrolling (Lenis), GSAP ScrollTrigger animations,
 * React Bits inspired SpotlightCard, BlurText, CountUp, Magnetic buttons,
 * Dark/Light theme toggle, Interactive Programme Filters, and Form Handling.
 */

(() => {
  'use strict';

  const html = document.documentElement;
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  /* -------------------------------------------------------
     0. INNOVATIVE MATH, SCIENCE, ROCKET & STUDY BACKDROP
  ------------------------------------------------------- */
  (function mountStudyBackdrop() {
    if (document.querySelector('.study-backdrop')) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'study-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    const svgs = {
      rocket:
        '<svg viewBox="0 0 64 64"><path d="M32 6c9 8 14 19 14 30l-8 8H26l-8-8C18 25 23 14 32 6z"/><circle cx="32" cy="24" r="5"/><path d="M18 32l-8 8 8 4M46 32l8 8-8 4M28 44l-2 10 6-4 6 4-2-10"/></svg>',
      atom:
        '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="3.5" fill="currentColor"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(30 32 32)"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(-30 32 32)"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(90 32 32)"/></svg>',
      dna:
        '<svg viewBox="0 0 64 64"><path d="M20 8c0 12 24 12 24 24S20 44 20 56M44 8c0 12-24 12-24 24s24 12 24 24M23 15h18M23 49h18M26 24h12M26 40h12"/></svg>',
      flask:
        '<svg viewBox="0 0 64 64"><path d="M24 10h16M27 10v13L14 48a4 4 0 0 0 3.5 6h29a4 4 0 0 0 3.5-6L37 23V10"/><path d="M19 39h26"/></svg>',
      book:
        '<svg viewBox="0 0 64 64"><path d="M8 16c8-3 17-2 24 3 7-5 16-6 24-3v32c-8-3-17-2-24 3-7-5-16-6-24-3V16z"/><path d="M32 19v32"/></svg>',
      gradCap:
        '<svg viewBox="0 0 64 64"><path d="M6 26l26-11 26 11-26 11-26-11z"/><path d="M16 31v12c0 5 7 9 16 9s16-4 16-9V31M54 28v15"/></svg>',
    };

    const items = [
      { type: 'svg', key: 'rocket', top: '12%', left: '4%', rot: '-14deg', dur: '24s', delay: '0s' },
      { type: 'eq', text: 'E = mc²', top: '16%', right: '6%', rot: '6deg', dur: '28s', delay: '-4s' },
      { type: 'svg', key: 'atom', top: '28%', left: '8%', rot: '0deg', dur: '32s', delay: '-8s', hideMobile: true },
      { type: 'eq', text: 'a² + b² = c²', top: '34%', right: '5%', rot: '-7deg', dur: '26s', delay: '-2s' },
      { type: 'svg', key: 'dna', top: '48%', left: '3%', rot: '10deg', dur: '30s', delay: '-6s', hideMobile: true },
      { type: 'eq', text: '∫ f(x) dx', top: '54%', right: '7%', rot: '5deg', dur: '25s', delay: '-10s' },
      { type: 'svg', key: 'flask', top: '66%', left: '6%', rot: '-8deg', dur: '29s', delay: '-3s' },
      { type: 'eq', text: 'sin²θ + cos²θ = 1', top: '72%', right: '4%', rot: '-5deg', dur: '27s', delay: '-7s', hideMobile: true },
      { type: 'svg', key: 'book', top: '82%', left: '5%', rot: '6deg', dur: '31s', delay: '-11s' },
      { type: 'eq', text: 'F = ma · π ≈ 3.14159', top: '86%', right: '6%', rot: '4deg', dur: '24s', delay: '-5s' },
      { type: 'svg', key: 'gradCap', top: '42%', left: '47%', rot: '-6deg', dur: '34s', delay: '-9s', hideMobile: true },
      { type: 'eq', text: 'ΔG = ΔH − TΔS', top: '22%', left: '44%', rot: '4deg', dur: '30s', delay: '-12s', hideMobile: true },
    ];

    items.forEach((item) => {
      const el = document.createElement('span');
      el.className = `study-item ${item.type === 'svg' ? 'study-svg' : 'study-eq'}${item.hideMobile ? ' hide-mobile' : ''}`;
      el.style.top = item.top;
      if (item.left) el.style.left = item.left;
      if (item.right) el.style.right = item.right;
      el.style.setProperty('--rot', item.rot);
      el.style.setProperty('--float-dur', item.dur);
      el.style.setProperty('--float-delay', item.delay);

      if (item.type === 'svg') {
        el.innerHTML = svgs[item.key];
      } else {
        el.textContent = item.text;
      }
      backdrop.appendChild(el);
    });

    document.body.prepend(backdrop);
  })();

  /* -------------------------------------------------------
     1. DARK / LIGHT MODE TOGGLE
  ------------------------------------------------------- */
  const THEME_KEY = 'vijayshree-educare-theme';
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light') {
    html.classList.remove('dark');
  } else {
    html.classList.add('dark');
  }

  let isSwitchingTheme = false;

  themeToggle?.addEventListener('click', () => {
    const applyTheme = () => {
      const isDark = html.classList.toggle('dark');
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      applyTheme();
      return;
    }

    if (isSwitchingTheme) return;
    isSwitchingTheme = true;

    const currentlyDark = html.classList.contains('dark');
    const curtainVariant = currentlyDark ? ' curtain-light' : '';

    const leftCurtain = document.createElement('div');
    leftCurtain.className = `theme-curtain theme-curtain-left${curtainVariant}`;
    leftCurtain.setAttribute('aria-hidden', 'true');

    const rightCurtain = document.createElement('div');
    rightCurtain.className = `theme-curtain theme-curtain-right${curtainVariant}`;
    rightCurtain.setAttribute('aria-hidden', 'true');

    document.body.append(leftCurtain, rightCurtain);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        leftCurtain.classList.add('closed');
        rightCurtain.classList.add('closed');
      });
    });

    setTimeout(() => {
      applyTheme();
    }, 480);

    setTimeout(() => {
      leftCurtain.classList.remove('closed');
      rightCurtain.classList.remove('closed');
    }, 580);

    setTimeout(() => {
      leftCurtain.remove();
      rightCurtain.remove();
      isSwitchingTheme = false;
    }, 1100);
  });

  /* -------------------------------------------------------
     2. MOBILE MENU DRAWER
  ------------------------------------------------------- */
  function closeMobileDrawer() {
    mobileMenuBtn?.classList.remove('open');
    mobileDrawer?.classList.remove('open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
  }

  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  document.addEventListener('click', (e) => {
    if (
      mobileDrawer?.classList.contains('open') &&
      navbar &&
      !navbar.contains(e.target)
    ) {
      closeMobileDrawer();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('open')) {
      closeMobileDrawer();
    }
  });

  /* -------------------------------------------------------
     3. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER
  ------------------------------------------------------- */
  let lenis = null;

  if (typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  /* Smooth anchor scrolling for same-page hashes */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -72 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* Navbar glass state */
  function handleScrollUI() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  /* -------------------------------------------------------
     4. GSAP ENTRANCE, BLUR-TEXT, COUNT-UP & SCROLL REVEALS
  ------------------------------------------------------- */
  if (window.gsap) {
    const gsap = window.gsap;

    /* Ultra-smooth GPU-composited Hero Reveal */
    gsap.from('.hero-anim', {
      y: 22,
      opacity: 0,
      duration: 0.78,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });

    /* ScrollTrigger Section Reveals (skip elements handled by staggered grids) */
    if (window.ScrollTrigger) {
      const staggeredSelector =
        '.usp-grid, .ecosystem-grid, .overview-grid, .directors-grid, .faculty-grid, .fees-grid, .market-grid, .roadmap-steps';

      gsap.utils.toArray('.reveal-up').forEach((el) => {
        if (el.closest(staggeredSelector)) return;
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      window.addEventListener('load', () => {
        window.ScrollTrigger.refresh();
      });

      /* Staggered Grid Cascades on Scroll */
      [
        ['.usp-grid', '.usp-card'],
        ['.ecosystem-grid', '.eco-card'],
        ['.overview-grid', '.overview-card'],
        ['.directors-grid', '.director-card'],
        ['.faculty-grid', '.faculty-card'],
        ['.fees-grid', '.fee-card'],
      ].forEach(([containerSel, itemSel]) => {
        const container = document.querySelector(containerSel);
        if (!container) return;
        gsap.from(container.querySelectorAll(itemSel), {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 88%',
            once: true,
          },
        });
      });

      /* Stagger visible programme cards on scroll */
      const programsGrid = document.querySelector('#programsGrid');
      if (programsGrid) {
        gsap.from(programsGrid.querySelectorAll('.program-card:not(.hidden-card)'), {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: programsGrid,
            start: 'top 88%',
            once: true,
          },
        });
      }

      /* React Bits CountUp Animation */
      gsap.utils.toArray('.count-up').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${counter.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      /* Animated Resource Allocation Progress Bars */
      gsap.utils.toArray('.allocation-fill').forEach((bar) => {
        const targetWidth = bar.style.width || '0%';
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: targetWidth,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }
  }

  /* -------------------------------------------------------
     5. SPOTLIGHT CARDS, MAGNETIC BUTTONS & 3D TILT
  ------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!prefersReducedMotion && hasFinePointer) {
    const spotlightSelectors = [
      '.usp-card',
      '.program-card',
      '.eco-card',
      '.stp-card',
      '.director-card',
      '.faculty-card',
      '.fee-card',
      '.timing-card',
      '.overview-card',
      '.market-card',
      '.vm-card',
      '.solution-card',
      '.allocation-item',
      '.contact-detail-card',
      '.location-card',
    ].join(', ');

    document.querySelectorAll(spotlightSelectors).forEach((card) => {
      card.classList.add('spotlight-card');
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
        card.style.setProperty('--spot-opacity', '1');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--spot-opacity', '0');
      });
    });

    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* -------------------------------------------------------
     6. INTERACTIVE PROGRAMME FILTER TABS + SLIDING PILL
  ------------------------------------------------------- */
  const filterTabsWrap = document.querySelector('.filter-tabs');
  const tabIndicator = document.querySelector('.tab-indicator');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const programCards = document.querySelectorAll('.program-card');

  function updateTabIndicator(activeTab) {
    if (!tabIndicator || !filterTabsWrap || !activeTab) return;
    tabIndicator.style.width = `${activeTab.offsetWidth}px`;
    tabIndicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }

  const urlTrack = new URLSearchParams(window.location.search).get('track');
  const targetInitialTab = urlTrack
    ? document.querySelector(`.filter-tab[data-filter="${urlTrack}"]`)
    : null;

  if (targetInitialTab) {
    filterTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    targetInitialTab.classList.add('active');
    targetInitialTab.setAttribute('aria-selected', 'true');
    programCards.forEach((card) => {
      const matches = urlTrack === 'all' || card.dataset.category === urlTrack;
      card.classList.toggle('hidden-card', !matches);
    });
  }

  const initialActiveTab = document.querySelector('.filter-tab.active');
  if (initialActiveTab) {
    requestAnimationFrame(() => updateTabIndicator(initialActiveTab));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const current = document.querySelector('.filter-tab.active');
        if (current) updateTabIndicator(current);
      });
    }
    window.addEventListener('resize', () => {
      const current = document.querySelector('.filter-tab.active');
      if (current) updateTabIndicator(current);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      updateTabIndicator(tab);

      const visibleCards = [];
      programCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !matches);
        if (matches) visibleCards.push(card);
      });

      if (window.gsap && visibleCards.length) {
        window.gsap.fromTo(
          visibleCards,
          { y: 18, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
      window.ScrollTrigger?.refresh();
    });
  });

  /* -------------------------------------------------------
     7. INSTITUTIONAL FAQ ACCORDION
  ------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* -------------------------------------------------------
     8. PROGRAMME ENQUIRY MODAL
  ------------------------------------------------------- */
  const programModal = document.getElementById('programModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalProgramTitle = document.getElementById('modalProgramTitle');
  const modalProgramInput = document.getElementById('modalProgramInput');
  const modalInquiryForm = document.getElementById('modalInquiryForm');
  const modalFormToast = document.getElementById('modalFormToast');

  function openProgramModal(programName) {
    if (!programModal) return;
    if (modalProgramTitle) modalProgramTitle.textContent = programName;
    if (modalProgramInput) modalProgramInput.value = programName;
    if (modalFormToast) {
      modalFormToast.textContent = '';
      modalFormToast.classList.remove('error');
    }
    programModal.classList.add('open');
    programModal.setAttribute('aria-hidden', 'false');
    lenis?.stop();
    document.getElementById('modalName')?.focus();
  }

  function closeProgramModal() {
    if (!programModal) return;
    programModal.classList.remove('open');
    programModal.setAttribute('aria-hidden', 'true');
    lenis?.start();
  }

  document.querySelectorAll('.program-enquire-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProgramModal(btn.dataset.program || 'Programme Enquiry');
    });
  });

  modalCloseBtn?.addEventListener('click', closeProgramModal);

  programModal?.addEventListener('click', (e) => {
    if (e.target === programModal) closeProgramModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && programModal?.classList.contains('open')) {
      closeProgramModal();
    }
  });

  const WHATSAPP_NUMBER = '919371275439';
  const TARGET_EMAIL = 'kp2082006@gmail.com';

  function sendToWhatsApp(details) {
    const lines = [
      '*VIJAYSHREE ACADEMY, VITA*',
      '_New Admission / Programme Enquiry_',
      '--------------------------------',
      '',
      '*Student / Parent Details*',
      `• *Name:* ${details.fullName}`,
      `• *Phone:* ${details.phone}`,
      `• *Email:* ${details.email}`,
    ];
    if (details.grade) lines.push(`• *Grade / Role:* ${details.grade}`);

    lines.push(
      '',
      '*Enquiry Details*',
      `• *Programme:* ${details.programme}`
    );
    if (details.mode) lines.push(`• *Preferred Mode:* ${details.mode}`);
    if (details.message) lines.push(`• *Message:* ${details.message}`);

    lines.push(
      '',
      '--------------------------------',
      '_Sent via Vijayshree Educare Website_'
    );

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    return url;
  }

  async function sendToEmail(details) {
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Enquiry: ${details.programme} — ${details.fullName}`,
          _replyto: details.email,
          _template: 'table',
          Name: details.fullName,
          Phone: details.phone,
          Email: details.email,
          Programme: details.programme,
          'Grade / Role': details.grade || 'Not specified',
          'Preferred Mode': details.mode || 'Not specified',
          Message: details.message || 'None',
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  function showSuccessToast(toastEl, label, waUrl) {
    if (!toastEl) return;
    toastEl.classList.remove('error');
    toastEl.textContent = '';

    toastEl.appendChild(
      document.createTextNode(`Enquiry sent to email & opening WhatsApp for ${label}. `)
    );
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.textDecoration = 'underline';
    link.textContent = 'Click here if WhatsApp did not open';
    toastEl.appendChild(link);
    toastEl.appendChild(document.createTextNode('.'));
  }

  modalInquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('modalName').value.trim();
    const phone = document.getElementById('modalPhone').value.trim();
    const email = document.getElementById('modalEmail')?.value.trim() || '';
    const grade = document.getElementById('modalGrade')?.value.trim() || '';
    const mode = document.getElementById('modalMode')?.value || '';
    const message = document.getElementById('modalMessage')?.value.trim() || '';
    const selectedProgram = modalProgramInput?.value.trim() || 'this programme';

    if (!fullName || phone.replace(/\D/g, '').length < 7 || !email.includes('@')) {
      modalFormToast.textContent = 'Please enter a valid full name, phone number, and email address.';
      modalFormToast.classList.add('error');
      return;
    }

    const payload = {
      fullName,
      phone,
      email,
      programme: selectedProgram,
      grade,
      mode,
      message,
    };

    sendToEmail(payload);
    const waUrl = sendToWhatsApp(payload);

    showSuccessToast(modalFormToast, selectedProgram, waUrl);
    modalInquiryForm.reset();
    if (modalProgramInput) modalProgramInput.value = selectedProgram;
  });

  /* -------------------------------------------------------
     9. INQUIRY FORM VALIDATION & FEEDBACK
  ------------------------------------------------------- */
  const inquiryForm = document.getElementById('inquiryForm');
  const formToast = document.getElementById('formToast');

  inquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email')?.value.trim() || '';
    const interest = document.getElementById('interest').value;
    const mode = document.getElementById('mode')?.value || '';
    const message = document.getElementById('message')?.value.trim() || '';

    if (!fullName || phone.replace(/\D/g, '').length < 7 || !email.includes('@') || !interest) {
      formToast.textContent = 'Please enter a valid name, phone number, email address, and programme.';
      formToast.classList.add('error');
      return;
    }

    const payload = {
      fullName,
      phone,
      email,
      programme: interest,
      mode,
      message,
    };

    sendToEmail(payload);
    const waUrl = sendToWhatsApp(payload);

    showSuccessToast(formToast, interest, waUrl);
    inquiryForm.reset();
  });
})();
