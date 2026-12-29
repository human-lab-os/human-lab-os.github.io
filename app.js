(() => {
  const cfg = window.SITE_CONFIG || {};
  const data = window.HUMAN_LAB_DATA || {};

  /* ------------------------------------------------------------------
     1. CINEMATIC PROCEDURAL HORIZON CANVAS (HiDPI, zero image weight)
     ------------------------------------------------------------------ */
  const canvas = document.getElementById('horizon-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let stars = [];

    function initCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(180, Math.floor((w * h) / 6800));
      stars = Array.from({ length: count }, (_, i) => {
        // Deterministic pseudo-random spread for crisp consistent framing
        const s1 = Math.sin(i * 12.9898) * 43758.5453;
        const s2 = Math.sin(i * 78.233) * 43758.5453;
        const s3 = Math.sin(i * 45.164) * 43758.5453;
        return {
          x: (s1 - Math.floor(s1)) * w,
          y: (s2 - Math.floor(s2)) * (h * 0.78),
          r: 0.55 + (s3 - Math.floor(s3)) * 1.4,
          a: 0.25 + (s3 - Math.floor(s3)) * 0.7,
          phase: i * 0.7
        };
      });
      drawScene(w, h, 0);
    }

    function drawScene(w, h, t) {
      ctx.clearRect(0, 0, w, h);

      // Deep nebula clouds
      const neb1 = ctx.createRadialGradient(w * 0.16, h * 0.28, 10, w * 0.16, h * 0.28, w * 0.45);
      neb1.addColorStop(0, 'rgba(99, 102, 241, 0.16)');
      neb1.addColorStop(0.5, 'rgba(56, 189, 248, 0.05)');
      neb1.addColorStop(1, 'rgba(5, 5, 10, 0)');
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, w, h);

      const neb2 = ctx.createRadialGradient(w * 0.85, h * 0.24, 10, w * 0.85, h * 0.24, w * 0.42);
      neb2.addColorStop(0, 'rgba(56, 189, 248, 0.13)');
      neb2.addColorStop(0.55, 'rgba(79, 70, 229, 0.05)');
      neb2.addColorStop(1, 'rgba(5, 5, 10, 0)');
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, w, h);

      // Starfield
      for (const s of stars) {
        const twinkle = 0.65 + 0.35 * Math.sin(t * 0.0012 + s.phase);
        ctx.fillStyle = `rgba(226, 232, 240, ${(s.a * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Luminous curved planetary limb (Earth-like atmosphere arc)
      const cx = w * 0.5;
      const radius = Math.max(w * 1.18, 920);
      const cy = h * 0.77 + radius;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI * 1.18, Math.PI * 1.82);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.68)';
      ctx.lineWidth = 2.2;
      ctx.shadowColor = 'rgba(56, 189, 248, 0.9)';
      ctx.shadowBlur = 28;
      ctx.stroke();

      // Inner atmospheric planet surface glow
      const planetGrad = ctx.createRadialGradient(cx, h * 0.77, 10, cx, h * 0.95, w * 0.62);
      planetGrad.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
      planetGrad.addColorStop(0.45, 'rgba(30, 58, 138, 0.24)');
      planetGrad.addColorStop(1, 'rgba(5, 5, 10, 0.96)');
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 1, Math.PI * 1.15, Math.PI * 1.85);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = planetGrad;
      ctx.shadowBlur = 0;
      ctx.fill();
      ctx.restore();
    }

    initCanvas();
    window.addEventListener('resize', initCanvas);
  }

  /* ------------------------------------------------------------------
     2. HYDRATE CONFIG (PRICE, CHECKOUT WITH UTM PASS-THROUGH, SUPPORT)
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-price]').forEach((el) => {
    el.textContent = String(cfg.priceUsd || 49);
  });
  document.querySelectorAll('[data-old-price]').forEach((el) => {
    el.textContent = String(cfg.oldPriceUsd || 79);
  });

  const paymentMethodsEl = document.getElementById('payment-methods-text');
  const deliveryNoteEl = document.getElementById('delivery-note-text');
  if (paymentMethodsEl && cfg.paymentMethodsNote) paymentMethodsEl.textContent = cfg.paymentMethodsNote;
  if (deliveryNoteEl && cfg.deliveryNote) deliveryNoteEl.textContent = cfg.deliveryNote;

  const supportLink = document.getElementById('support-link');
  if (supportLink && cfg.supportUrl) {
    supportLink.href = cfg.supportUrl;
    supportLink.textContent = `${cfg.supportLabel || 'Поддержка в Telegram'} ↗`;
  }

  const checkoutBtn = document.getElementById('main-checkout-btn');
  const checkoutNote = document.getElementById('checkout-status-note');
  const payModal = document.getElementById('payment-modal');
  const payModalClose = document.getElementById('pay-modal-close');
  const payOptRu = document.getElementById('pay-opt-ru');
  const payOptIntl = document.getElementById('pay-opt-intl');
  const payIntlNote = document.getElementById('pay-intl-note');
  const payModalSupport = document.getElementById('pay-modal-support');

  function buildUrlWithUtm(rawUrl) {
    const targetUrl = new URL(rawUrl, window.location.href);
    const currentParams = new URLSearchParams(window.location.search);
    currentParams.forEach((val, key) => {
      if (!targetUrl.searchParams.has(key)) targetUrl.searchParams.set(key, val);
    });
    return targetUrl.toString();
  }

  if (payModalSupport && cfg.supportUrl) {
    payModalSupport.href = cfg.supportUrl;
  }

  const checkoutCfg = cfg.checkout || {};
  const ruUrl = checkoutCfg.ruUrl || cfg.checkoutUrl || '';
  const ruReady = typeof checkoutCfg.ruReady === 'boolean' ? checkoutCfg.ruReady : Boolean(cfg.isCheckoutReady);
  const intlUrl = checkoutCfg.intlUrl || '';
  const intlReady = Boolean(checkoutCfg.intlReady && intlUrl);

  if (payOptRu) {
    if (ruReady && ruUrl) {
      payOptRu.href = buildUrlWithUtm(ruUrl);
      payOptRu.target = '_blank';
      payOptRu.rel = 'noopener noreferrer';
    } else {
      payOptRu.addEventListener('click', (e) => {
        e.preventDefault();
        if (checkoutNote) {
          checkoutNote.textContent = 'Подключи ссылку lava.top в config.js (checkout.ruUrl + ruReady: true).';
        }
      });
    }
  }

  if (payOptIntl) {
    if (intlReady) {
      payOptIntl.href = buildUrlWithUtm(intlUrl);
      payOptIntl.target = '_blank';
      payOptIntl.rel = 'noopener noreferrer';
    } else {
      payOptIntl.addEventListener('click', (e) => {
        e.preventDefault();
        if (payIntlNote) {
          payIntlNote.hidden = false;
          payIntlNote.innerHTML = `Международный шлюз подключается. Напиши в <a href="${cfg.supportUrl || 'https://t.me/human_lab_os'}" target="_blank" rel="noopener noreferrer">поддержку в Telegram ↗</a> — поможем оплатить за пару минут.`;
        }
      });
    }
  }

  function openPayModal() {
    if (!payModal) return;
    payModal.hidden = false;
    requestAnimationFrame(() => payModal.classList.add('is-open'));
    document.body.classList.add('modal-open');
    if (payModalClose) payModalClose.focus();
  }

  function closePayModal() {
    if (!payModal || payModal.hidden) return;
    payModal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      if (!payModal.classList.contains('is-open')) payModal.hidden = true;
    }, 180);
    if (checkoutBtn) checkoutBtn.focus();
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openPayModal();
    });
  }

  if (payModal) {
    payModal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closePayModal);
    });
    if (payModalClose) payModalClose.addEventListener('click', closePayModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !payModal.hidden) closePayModal();
    });
  }

  // Optional Lead Magnet slot
  const lmSlot = document.getElementById('lead-magnet-slot');
  if (lmSlot && cfg.leadMagnet && cfg.leadMagnet.enabled) {
    lmSlot.hidden = false;
    lmSlot.innerHTML = `
      <span class="vault-badge">${cfg.leadMagnet.badge}</span>
      <h3 style="margin:0 0 6px;font-size:20px;color:#fff;">${cfg.leadMagnet.title}</h3>
      <p style="margin:0 0 14px;font-size:14px;color:#94a3b8;">${cfg.leadMagnet.description}</p>
      <a href="${cfg.leadMagnet.url}" class="btn-glass-pill">${cfg.leadMagnet.ctaLabel} →</a>
    `;
  }

  /* ------------------------------------------------------------------
     3. MOBILE HORIZONTAL FAN: CENTER FEATURED CARD + SWIPE DOTS
     ------------------------------------------------------------------ */
  const fanStage = document.getElementById('fan-stage');
  const fanDots = Array.from(document.querySelectorAll('#fan-dots .fan-dot'));
  const fanCards = fanStage ? Array.from(fanStage.querySelectorAll('.fan-card')) : [];

  function setActiveFanDot(index) {
    fanDots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === index);
      dot.setAttribute('aria-selected', String(idx === index));
    });
  }

  function scrollToFanCard(index, smooth = true) {
    const card = fanCards[index];
    if (!fanStage || !card) return;
    const left = card.offsetLeft - (fanStage.clientWidth - card.clientWidth) / 2;
    fanStage.scrollTo({ left: Math.max(0, left), behavior: smooth ? 'smooth' : 'auto' });
    setActiveFanDot(index);
  }

  if (fanStage && fanCards.length) {
    if (window.innerWidth <= 900) {
      requestAnimationFrame(() => scrollToFanCard(2, false));
    }

    let scrollTicking = false;
    fanStage.addEventListener('scroll', () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const center = fanStage.scrollLeft + fanStage.clientWidth / 2;
        let closestIdx = 0;
        let closestDist = Infinity;
        fanCards.forEach((card, idx) => {
          const cardCenter = card.offsetLeft + card.clientWidth / 2;
          const dist = Math.abs(cardCenter - center);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });
        setActiveFanDot(closestIdx);
        scrollTicking = false;
      });
    }, { passive: true });

    fanDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.slide);
        if (!Number.isNaN(idx)) scrollToFanCard(idx, true);
      });
    });
  }

  /* ------------------------------------------------------------------
     3B. INTERACTIVE SLEEP DEBT CALCULATOR (CARD 2 IN 3D FAN)
     ------------------------------------------------------------------ */
  const sleepState = { norm: 8.0, actual: 6.5 };
  const normEl = document.getElementById('sleep-norm-val');
  const actualEl = document.getElementById('sleep-actual-val');
  const debtBox = document.getElementById('sleep-debt-box');
  const debtValEl = document.getElementById('sleep-debt-val');
  const debtStatusEl = document.getElementById('sleep-debt-status');
  const debtNoteEl = document.getElementById('sleep-debt-note');

  function updateSleepCalc() {
    if (!normEl || !actualEl || !debtBox || !debtValEl || !debtStatusEl) return;
    normEl.textContent = sleepState.norm.toFixed(1);
    actualEl.textContent = sleepState.actual.toFixed(1);

    const diff = (sleepState.actual - sleepState.norm) * 7;
    const debt = Math.max(0, -diff);

    debtBox.classList.remove('mw-result-warn', 'mw-result-mid');
    debtStatusEl.classList.remove('mw-status-ok', 'mw-status-mid', 'mw-status-warn');

    if (debt <= 0) {
      debtValEl.textContent = '0 ч';
      debtStatusEl.textContent = 'В норме';
      debtStatusEl.classList.add('mw-status-ok');
      if (debtNoteEl) debtNoteEl.textContent = 'Отличный режим — долга сна нет';
    } else if (debt <= 5) {
      debtValEl.textContent = `−${debt.toFixed(1).replace(/\.0$/, '')} ч`;
      debtBox.classList.add('mw-result-mid');
      debtStatusEl.textContent = 'Умеренный';
      debtStatusEl.classList.add('mw-status-mid');
      if (debtNoteEl) debtNoteEl.textContent = 'Закрывается за 2–3 спокойные ночи';
    } else {
      debtValEl.textContent = `−${debt.toFixed(1).replace(/\.0$/, '')} ч`;
      debtBox.classList.add('mw-result-warn');
      debtStatusEl.textContent = 'Высокий';
      debtStatusEl.classList.add('mw-status-warn');
      if (debtNoteEl) debtNoteEl.textContent = 'Падают фокус, память и восстановление';
    }
  }

  document.querySelectorAll('.mw-step-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const field = btn.dataset.sleepField;
      const delta = Number(btn.dataset.delta || 0);
      if (field === 'norm') {
        sleepState.norm = Math.min(11, Math.max(5, Number((sleepState.norm + delta).toFixed(1))));
      } else if (field === 'actual') {
        sleepState.actual = Math.min(11, Math.max(3, Number((sleepState.actual + delta).toFixed(1))));
      }
      updateSleepCalc();
    });
  });
  updateSleepCalc();

  /* ------------------------------------------------------------------
     4. INTERACTIVE SYMPTOM ROUTE TABS (PHASE 01)
     ------------------------------------------------------------------ */
  const routePanel = document.getElementById('route-panel');
  const routeTabs = document.querySelectorAll('.route-tab');

  function renderRoute(id) {
    const route = (data.entryRoutes || []).find((r) => r.id === id) || (data.entryRoutes || [])[0];
    if (!route || !routePanel) return;
    routePanel.innerHTML = `
      <div class="route-panel-grid">
        <div class="rp-col">
          <span class="rp-label">СИМПТОМ</span>
          <p class="rp-symptom">${route.symptom}</p>
          <div class="rp-sections">
            <span class="rp-chip">${route.primarySection}</span>
            <span class="rp-chip">${route.linkedSection}</span>
          </div>
          <ul class="rp-articles">
            ${route.articles.map((a) => `<li>${a}</li>`).join('')}
          </ul>
        </div>
        <div class="rp-col">
          <span class="rp-label">ПЕРВЫЙ СПРИНТ В HUMAN OS</span>
          <p class="rp-sprint-text">${route.sprintRule}</p>
          <span class="rp-window">${route.sprintWindow}</span>
        </div>
      </div>
    `;
  }

  routeTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      routeTabs.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderRoute(btn.dataset.route);
    });
  });
  renderRoute('thinking');

  /* ------------------------------------------------------------------
     5. CURRICULUM FILTER + EXPANDABLE 11 SECTIONS (79 ARTICLES)
     ------------------------------------------------------------------ */
  const curriculumGrid = document.getElementById('curriculum-grid');
  const filterBtns = document.querySelectorAll('.filter-pill');

  function pluralArticles(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} статья`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} статьи`;
    return `${n} статей`;
  }

  function renderCurriculum(cluster = 'all') {
    if (!curriculumGrid) return;
    const list = (data.sections || []).filter((s) => cluster === 'all' || s.cluster === cluster);
    curriculumGrid.innerHTML = list.map((sec) => `
      <article class="sec-card">
        <button type="button" class="sec-toggle" aria-expanded="false">
          <div class="sec-top">
            <span class="sec-num">РАЗДЕЛ ${sec.num}</span>
            <span class="sec-count">${pluralArticles(sec.articles.length)} ▾</span>
          </div>
          <h3 class="sec-title">${sec.title}</h3>
          <p class="sec-summary">${sec.summary}</p>
          <div class="sec-extras">
            ${sec.extras.map((ex) => `<span>${ex}</span>`).join('')}
          </div>
        </button>
        <div class="sec-articles-wrap" hidden>
          <ol class="sec-articles-list">
            ${sec.articles.map((art) => `<li>${art}</li>`).join('')}
          </ol>
        </div>
      </article>
    `).join('');

    curriculumGrid.querySelectorAll('.sec-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        const body = btn.nextElementSibling;
        if (body) body.hidden = expanded;
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCurriculum(btn.dataset.cluster);
    });
  });
  renderCurriculum('all');

  /* ------------------------------------------------------------------
     7. FAQ ACCORDION
     ------------------------------------------------------------------ */
  const faqList = document.getElementById('faq-list');
  if (faqList && Array.isArray(data.faq)) {
    faqList.innerHTML = data.faq.map((item, idx) => `
      <article class="faq-item">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-a" ${idx === 0 ? '' : 'hidden'}>${item.a}</div>
      </article>
    `).join('');

    faqList.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        const ans = btn.nextElementSibling;
        if (ans) ans.hidden = open;
      });
    });
  }

  /* ------------------------------------------------------------------
     7. FLOATING BACK-TO-TOP BUTTON
     ------------------------------------------------------------------ */
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 420);
    };
    window.addEventListener('scroll', toggleScrollTop, { passive: true });
    toggleScrollTop();

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
