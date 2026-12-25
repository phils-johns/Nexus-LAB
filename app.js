/* ============================================
   NEXUS-LAB — Application Logic (No database)
   All conversions go directly to WhatsApp.
   ============================================ */
(() => {
  'use strict';

  const WA_NUMBER = '22892718014';
  const WA_DEFAULT = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Bonjour Nexus-LAB, je souhaite discuter d'un projet.")}`;

  const waLink = (text) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  const openWhatsApp = (message) => {
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
  };

  /* ---------- Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
  }

  /* ---------- Tabs ---------- */
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const panels = {
    agence: document.getElementById('tab-agence'),
    lab: document.getElementById('tab-lab'),
    brief: document.getElementById('tab-brief'),
  };

  function switchTab(name) {
    navItems.forEach((btn) => {
      const active = btn.dataset.tab === name;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(panels).forEach(([key, panel]) => {
      const active = key === name;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Re-trigger entry animation
    if (panels[name]) {
      panels[name].style.animation = 'none';
      void panels[name].offsetWidth;
      panels[name].style.animation = '';
    }
  }

  navItems.forEach((btn) =>
    btn.addEventListener('click', () => switchTab(btn.dataset.tab))
  );

  const goHome = () => switchTab('agence');
  document.getElementById('brandHome').addEventListener('click', goHome);
  document.getElementById('brandHome').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goHome(); }
  });

  /* ---------- Global WhatsApp triggers ---------- */
  const defaultMsg = "Bonjour Nexus-LAB, je souhaite discuter d'un projet.";
  ['topCta', 'heroCta', 'agenceBottomCta'].forEach((id) => {
    document.getElementById(id).addEventListener('click', () => openWhatsApp(defaultMsg));
  });

  // Ensure floating button uses exact required URL
  document.getElementById('waFloat').href = WA_DEFAULT;

  /* ---------- Services (3 Pillars) ---------- */
  document.querySelectorAll('.service-wa-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.dataset.service;
      openWhatsApp(
        `Bonjour Nexus-LAB, je souhaite discuter du service « ${service} » pour mon projet.`
      );
    });
  });

  /* ---------- Portfolio Data ---------- */
  const projects = [
    {
      category: 'branding',
      tag: 'Branding',
      visualClass: 'project-card__visual--luma',
      icon: '<svg width="42" height="42"><use href="#ic-sparkle"/></svg>',
      visualName: 'Luma',
      visualSub: 'COSMETICS',
      year: '2026',
      title: 'Luma Cosmetics',
      desc: 'Une identité visuelle douce, lumineuse et premium pour une marque de soins naturels qui voulait se démarquer sur un marché saturé. Nous avons créé un univers de marque cohérent du logo jusqu\'aux packagings.',
      deliverables: [
        'Logo & monogramme sur-mesure',
        'Charte graphique & palette',
        'Design des packagings',
        'Direction artistique & shooting',
      ],
      result: '<strong>+68 %</strong> de reconnaissance de marque et un lancement sold-out en 3 semaines.',
      waMessage: "Bonjour Nexus-LAB, j'ai vu le projet Luma Cosmetics et je souhaite un résultat similaire pour ma marque.",
    },
    {
      category: 'marketing',
      tag: 'Marketing',
      visualClass: 'project-card__visual--afrobite',
      icon: '<svg width="42" height="42"><use href="#ic-plate"/></svg>',
      visualName: 'AfroBite',
      visualSub: 'FOOD & VIBES',
      year: '2026',
      title: 'AfroBite',
      desc: 'Le lancement digital d\'un restaurant afro-fusion : stratégie de contenu, campagnes Meta & TikTok et création de visuels gourmands qui ont transformé les curieux en habitués.',
      deliverables: [
        'Stratégie de contenu & calendrier',
        'Campagnes publicitaires Meta & TikTok',
        'Création de Reels & visuels',
        'Suivi des performances & optimisation',
      ],
      result: '<strong>3,4× plus</strong> de réservations en 60 jours avec un budget maîtrisé.',
      waMessage: "Bonjour Nexus-LAB, j'ai vu la campagne AfroBite et je veux booster mon restaurant / mon activité.",
    },
    {
      category: 'strategie',
      tag: 'Stratégie',
      visualClass: 'project-card__visual--novapay',
      icon: '<svg width="42" height="42"><use href="#ic-diamond"/></svg>',
      visualName: 'NovaPay',
      visualSub: 'FINTECH',
      year: '2025',
      title: 'NovaPay',
      desc: 'Refonte complète du positionnement et du site web d\'une fintech naissante. Un message clair, une expérience fluide et un parcours d\'inscription pensé pour convertir dès la première visite.',
      deliverables: [
        'Audit & repositionnement stratégique',
        'Architecture de l\'information',
        'Design UX/UI & site web responsive',
        'Optimisation du tunnel de conversion',
      ],
      result: '<strong>+112 %</strong> d\'inscriptions qualifiées dès le premier mois après refonte.',
      waMessage: "Bonjour Nexus-LAB, j'ai vu le projet NovaPay et je souhaite refonter mon positionnement / mon site web.",
    },
    {
      category: 'branding',
      tag: 'Branding',
      visualClass: 'project-card__visual--kora',
      icon: '<svg width="42" height="42"><use href="#ic-ring"/></svg>',
      visualName: 'Maison Kora',
      visualSub: 'MODE & LIFESTYLE',
      year: '2025',
      title: 'Maison Kora',
      desc: 'Une marque de mode au style minimaliste et affirmé, pensée de A à Z : nom, identité, typographie, étiquettes et lancement digital cohérent sur tous les points de contact.',
      deliverables: [
        'Naming & territoire de marque',
        'Identité visuelle & typographie',
        'Supports print & étiquetage',
        'Kit de lancement réseaux sociaux',
      ],
      result: 'Une identité <strong>reconnue instantanément</strong> et une première collection écoulée avant la fin du mois.',
      waMessage: "Bonjour Nexus-LAB, j'ai vu le projet Maison Kora et je souhaite lancer ma propre marque.",
    },
  ];

  /* ---------- Filters ---------- */
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      projectCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Project Modal ---------- */
  const modal = document.getElementById('projectModal');
  const modalVisual = document.getElementById('modalVisual');
  const modalIcon = document.getElementById('modalIcon');
  const modalVisualName = document.getElementById('modalVisualName');
  const modalVisualSub = document.getElementById('modalVisualSub');
  const modalTag = document.getElementById('modalTag');
  const modalYear = document.getElementById('modalYear');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalDeliverables = document.getElementById('modalDeliverables');
  const modalResult = document.getElementById('modalResult');
  const modalCta = document.getElementById('modalCta');

  let activeProject = null;
  let lastFocused = null;

  function openModal(index) {
    const p = projects[index];
    if (!p) return;
    activeProject = p;
    lastFocused = document.activeElement;

    modalVisual.className = `modal__visual ${p.visualClass}`;
    modalIcon.innerHTML = p.icon;
    modalVisualName.textContent = p.visualName;
    modalVisualSub.textContent = p.visualSub;
    modalTag.textContent = p.tag;
    modalYear.textContent = p.year;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalResult.innerHTML = p.result;
    modalDeliverables.innerHTML = p.deliverables
      .map((d) => `<li>${d}</li>`)
      .join('');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('modalClose').focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeProject = null;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  projectCards.forEach((card) => {
    const open = () => openModal(Number(card.dataset.project));
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  document.getElementById('modalBackdrop').addEventListener('click', closeModal);
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  modalCta.addEventListener('click', () => {
    if (activeProject) openWhatsApp(activeProject.waMessage);
  });

  /* ---------- Brief Express (3 steps) ---------- */
  const brief = {
    step: 1,
    need: null,
    delay: null,
    name: '',
  };

  const stepHints = { 1: 'Votre besoin', 2: 'Votre délai', 3: 'Votre projet' };
  const stepNum = document.getElementById('stepNum');
  const stepHint = document.getElementById('stepHint');
  const progressFill = document.getElementById('progressFill');
  const briefError = document.getElementById('briefError');
  const briefPrev = document.getElementById('briefPrev');
  const briefNext = document.getElementById('briefNext');
  const briefNextText = document.getElementById('briefNextText');
  const projectNameInput = document.getElementById('projectName');
  const summaryNeed = document.getElementById('summaryNeed');
  const summaryDelay = document.getElementById('summaryDelay');
  const summaryName = document.getElementById('summaryName');

  function hideError() {
    briefError.classList.remove('is-visible');
    briefError.textContent = '';
  }
  function showError(msg) {
    briefError.textContent = msg;
    briefError.classList.add('is-visible');
  }

  function updateSummary() {
    summaryNeed.textContent = brief.need || '—';
    summaryDelay.textContent = brief.delay || '—';
    summaryName.textContent = brief.name.trim() || '—';
  }

  function renderBrief() {
    hideError();
    document.querySelectorAll('.brief-step').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.step) === brief.step);
    });
    stepNum.textContent = String(brief.step);
    stepHint.textContent = stepHints[brief.step];
    progressFill.style.width = `${(brief.step / 3) * 100}%`;

    document.querySelectorAll('[data-step-dot]').forEach((dot) => {
      const n = Number(dot.dataset.stepDot);
      dot.classList.toggle('is-active', n === brief.step);
      dot.classList.toggle('is-done', n < brief.step);
    });

    briefPrev.disabled = brief.step === 1;
    briefNextText.textContent = brief.step === 3 ? 'Envoyer mon brief sur WhatsApp' : 'Continuer';
    updateSummary();
  }

  // Choice pills
  document.querySelectorAll('.choice-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const group = pill.dataset.group;
      document.querySelectorAll(`.choice-pill[data-group="${group}"]`).forEach((p) =>
        p.classList.toggle('is-selected', p === pill)
      );
      brief[group] = pill.dataset.value;
      hideError();
      updateSummary();
      // Ultra-fluid: auto advance after a short beat
      setTimeout(() => {
        if (brief.step === 1 && group === 'need' && brief.need) {
          brief.step = 2;
          renderBrief();
        } else if (brief.step === 2 && group === 'delay' && brief.delay) {
          brief.step = 3;
          renderBrief();
          projectNameInput.focus({ preventScroll: true });
        }
      }, 280);
    });
  });

  projectNameInput.addEventListener('input', () => {
    brief.name = projectNameInput.value;
    hideError();
    updateSummary();
  });

  projectNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      briefNext.click();
    }
  });

  briefPrev.addEventListener('click', () => {
    if (brief.step > 1) {
      brief.step -= 1;
      renderBrief();
    }
  });

  briefNext.addEventListener('click', () => {
    if (brief.step === 1) {
      if (!brief.need) return showError('Choisissez votre besoin pour continuer.');
      brief.step = 2;
      return renderBrief();
    }
    if (brief.step === 2) {
      if (!brief.delay) return showError('Choisissez un délai pour continuer.');
      brief.step = 3;
      renderBrief();
      projectNameInput.focus({ preventScroll: true });
      return;
    }
    // Step 3 — send to WhatsApp
    const projectName = projectNameInput.value.trim();
    if (!projectName) {
      showError('Indiquez le nom de votre entreprise ou projet.');
      projectNameInput.focus();
      return;
    }
    brief.name = projectName;
    updateSummary();

    const message = [
      'Bonjour Nexus-LAB, voici mon Brief Express :',
      '',
      `• Besoin : ${brief.need}`,
      `• Délai souhaité : ${brief.delay}`,
      `• Entreprise / Projet : ${projectName}`,
      '',
      'Je souhaite discuter de la suite avec vous !',
    ].join('\n');

    openWhatsApp(message);
    showToast('Brief prêt ! Ouverture de WhatsApp…');
  });

  renderBrief();

  /* ---------- PWA Service Worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // App works fine even if SW registration is unavailable (e.g. file://)
      });
    });
  }
})();
