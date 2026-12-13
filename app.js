/* ==========================================================================
   FSUU CITEC — Read-Only Portal Interactions
   Zero write operations; client-side filtering, program detail dialog,
   and scroll-synced active navigation state.
   ========================================================================== */

(() => {
  'use strict';

  const PROGRAMS = {
    bsit: {
      code: 'BSIT',
      title: 'Bachelor of Science in Information Technology',
      overview:
        'A 4-year undergraduate degree focused on designing, deploying, securing, and managing computing infrastructure, enterprise software, and modern digital services for organizations.',
      highlights:
        'Equips Urians with practical systems integration, web and mobile application engineering, database management, and IT governance skills suited for industry-ready deployment.',
      careers: [
        'Systems & Network Administrator',
        'Full-Stack Web & Mobile Developer',
        'IT Infrastructure & Cloud Specialist',
        'Information Systems Analyst'
      ]
    },
    bscs: {
      code: 'BSCS',
      title: 'Bachelor of Science in Computer Science',
      overview:
        'A 4-year degree specializing in advanced software design, coding theory, algorithms, and computer services.',
      highlights:
        'Develops elite coding and logical problem-solving skills to build next-generation artificial intelligence, architect complex software platforms, and pursue global tech roles.',
      careers: [
        'Software Engineer',
        'AI / Machine Learning Specialist',
        'Data Scientist / Engineer',
        'Information Security Analyst'
      ]
    },
    'bscs-da': {
      code: 'BSCS-DA',
      title: 'BS in Computer Science — Specialization in Data Science and Analytics',
      overview:
        'A 4-year undergraduate degree blending core software development and computing foundations with advanced training in statistical modeling, data mining, and machine learning.',
      highlights:
        'Combines rigorous software engineering with applied data science—preparing graduates for high-impact roles across global tech, finance, healthcare, and AI industries.',
      careers: [
        'Software Engineer',
        'AI / Machine Learning Specialist',
        'Data Scientist / Engineer',
        'Information Security Analyst'
      ]
    },
    'bsemc-da': {
      code: 'BSEMC-DA',
      title: 'BS in Entertainment & Multimedia Computing — Digital Animation',
      overview:
        'A 4-year degree dedicated to designing characters, building virtual worlds, and animating tomorrow’s media.',
      highlights:
        'Cultivates strong creative production pipelines, visual storytelling, and global remote-work readiness for the animation, film, and gaming sectors.',
      careers: [
        '3D Character Modeler / Rigger',
        '2D & 3D Media Animator',
        'Visual Effects (VFX) Artist',
        'Multimedia Motion Designer'
      ]
    },
    'bsemc-gd': {
      code: 'BSEMC-GD',
      title: 'BS in Entertainment & Multimedia Computing — Game Development',
      overview:
        'A 4-year degree to code game engines, design interactive mechanics, and build tomorrow’s virtual worlds.',
      highlights:
        'Focuses on interactive software engineering, real-time game engine architecture, and systems design tailored for the global gaming industry.',
      careers: [
        'Core Gameplay Programmer',
        'Systems & Level Designer',
        'Game Engine Technical Artist',
        'Quality Assurance (QA) Engineer'
      ]
    },
    blis: {
      code: 'BLIS',
      title: 'Bachelor of Library and Information Science',
      overview:
        'A 4-year degree designed to bridge traditional media, manage modern databases, and organize tomorrow’s data.',
      highlights:
        'Combines digital information skills with job stability and board-licensed credentials—addressing strong industry demand for licensed professionals with high post-graduation hiring rates.',
      careers: [
        'Licensed Professional Librarian',
        'Corporate Records Manager',
        'Historical Archivist / Museum Curator',
        'Digital Media & Database Specialist'
      ]
    }
  };

  /* --- 1. Program Discipline Filter --- */
  const programButtons = Array.from(document.querySelectorAll('[data-program-filter]'));
  const programCards = Array.from(document.querySelectorAll('#program-grid .program-card'));
  const programStatus = document.getElementById('program-filter-status');

  programButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.programFilter;
      programButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      let visibleCount = 0;
      programCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (programStatus) {
        programStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'program' : 'programs'}.`;
      }
    });
  });

  /* --- 2. Updates Category Filter --- */
  const updateButtons = Array.from(document.querySelectorAll('[data-update-filter]'));
  const updateCards = Array.from(document.querySelectorAll('#updates-grid .update-card'));
  const updateStatus = document.getElementById('update-filter-status');

  updateButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.updateFilter;
      updateButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      let visibleCount = 0;
      updateCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.updateCategory === filter;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (updateStatus) {
        updateStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'update' : 'updates'}.`;
      }
    });
  });

  /* --- 3. Accessible Program Details Dialog --- */
  const dialog = document.getElementById('program-dialog');
  const dialogCode = document.getElementById('dialog-code');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogOverview = document.getElementById('dialog-overview');
  const dialogHighlights = document.getElementById('dialog-highlights');
  const dialogCareers = document.getElementById('dialog-careers');
  const closeBtn = document.getElementById('dialog-close-btn');
  const doneBtn = document.getElementById('dialog-done-btn');
  let lastTrigger = null;

  const openProgramDialog = (key, triggerEl) => {
    const info = PROGRAMS[key];
    if (!info || !dialog) return;

    lastTrigger = triggerEl || null;
    dialogCode.textContent = info.code;
    dialogTitle.textContent = info.title;
    dialogOverview.textContent = info.overview;
    dialogHighlights.textContent = info.highlights;
    dialogCareers.innerHTML = '';

    info.careers.forEach((role) => {
      const li = document.createElement('li');
      li.className = 'type-body';
      li.textContent = role;
      dialogCareers.appendChild(li);
    });

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    closeBtn?.focus();
  };

  const closeProgramDialog = () => {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('[data-open-program]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProgramDialog(btn.dataset.openProgram, btn);
    });
  });

  closeBtn?.addEventListener('click', closeProgramDialog);
  doneBtn?.addEventListener('click', closeProgramDialog);

  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeProgramDialog();
    }
  });

  dialog?.addEventListener('close', () => {
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });

  /* --- 4. Scroll-Synced Active Navigation (Desktop + Mobile Tab Bar) --- */
  const sections = ['overview', 'programs', 'updates', 'about']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navLinks = Array.from(
    document.querySelectorAll('.desktop-nav .nav-link, .mobile-tab-bar .tab-item')
  );

  const setActiveSection = (sectionId) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      if (target === sectionId) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6]
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
})();
