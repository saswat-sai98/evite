document.addEventListener('DOMContentLoaded', async () => {
  const body = document.body;
  const ganeshIntro = document.getElementById('ganesh-intro');
  const doorOverlay = document.getElementById('door-overlay');
  const sealWrapper = document.getElementById('wax-seal-wrapper');
  const cardDeck = document.getElementById('card-deck');
  const cards = Array.from(document.querySelectorAll('.card-slide'));
  const progressContainer = document.getElementById('progress-dots');
  const bgMusic = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  const musicIcon = document.getElementById('music-icon');

  let isMusicPlaying = false;
  let doorOpened = false;

  /* 0. GUEST GROUP ROUTING (?g=ff | ?g=of | ?g=all) */
  const GUEST_GROUPS = {
    ff: { // Family Friends
      hideCards: ['mangalkrutya', 'haldi', 'polaroids', 'countdown'],
      saveSub: '28 – 29 January 2027<br>M.Rampur &amp; Muniguda',
      showChecklist: false,
      defaultEvent: 'Reception',
      contact: {
        name: 'Rajendra Kumar Sahu',
        phone: '+91 70084 48502',
        email: '' // Optional: add email or leave empty to hide
      },
      gcalDates: '20270128/20270130',
      gcalDetails:
        'Jan 28 (6:00 PM): Baraat & Shaadi (M.Rampur)\n' +
        'Jan 29 (7:30 PM): Reception (Muniguda)',
      gcalLocation: 'M.Rampur & Muniguda, Odisha'
    },
    of: { // Office Colleagues & Friends
      hideCards: ['mangalkrutya', 'haldi', 'polaroids'],
      saveSub: '28 – 29 January 2027<br>M.Rampur &amp; Muniguda',
      showChecklist: false,
      defaultEvent: 'Reception',
      gcalDates: '20270128/20270130',
      gcalDetails:
        'Jan 28 (6:00 PM): Baraat & Shaadi (M.Rampur)\n' +
        'Jan 29 (7:30 PM): Reception (Muniguda)',
      gcalLocation: 'M.Rampur & Muniguda, Odisha'
    },
    all: { // Close Friends (All Cards)
      hideCards: [],
      saveSub: '27 – 29 January 2027<br>Muniguda &amp; M.Rampur',
      showChecklist: true,
      defaultEvent: '',
      gcalDates: '20270127/20270130',
      gcalDetails:
        'Jan 27: Mangalkrutya & Haldi/Mehendi (Muniguda)\n' +
        'Jan 28 (6:00 PM): Baraat & Shaadi (M.Rampur)\n' +
        'Jan 29 (7:30 PM): Reception (Muniguda)',
      gcalLocation: 'Muniguda & M.Rampur, Odisha'
    }
  };

  const urlParams = new URLSearchParams(window.location.search);
  const groupKey = urlParams.get('g');
  // Base URL defaults to 'all' (change to 'ff' or 'of' if you want the bare link restricted)
  const activeGroup = GUEST_GROUPS[groupKey] || GUEST_GROUPS.all;

  // Remove uninvited card sections before loading
  document.querySelectorAll('.card-slide').forEach((section) => {
    if (activeGroup.hideCards.includes(section.dataset.card)) {
      section.remove();
    }
  });

  /* 1. LOAD MODULAR CARDS (Works via file:// and GitHub Pages) */
  cards.forEach((section) => {
    const key = section.dataset.card;
    if (window.CARDS && window.CARDS[key]) {
      section.innerHTML = window.CARDS[key];
    }
  });

  /* 1B. SYNC SAVE CARD & RSVP UI TO ACTIVE GROUP */
  const saveSubEl = document.querySelector('.save-sub');
  if (saveSubEl) saveSubEl.innerHTML = activeGroup.saveSub;

  if (!activeGroup.showChecklist) {
    const eventsGroup = document.querySelector('.rsvp-events-group');
    if (eventsGroup) eventsGroup.remove();

    const rsvpSub = document.querySelector('.rsvp-sub');
    if (rsvpSub) rsvpSub.textContent = 'Let us know you’ll be celebrating with us!';
  }

  // Override Travel & Contact info if the active group has a custom contact (e.g., ?g=ff)
  if (activeGroup.contact) {
    const contactCard = document.querySelector('.contact-card');
    if (contactCard) {
      const { name, phone, email } = activeGroup.contact;
      const telHref = phone.replace(/\s+/g, '');
      contactCard.innerHTML = `
        <p class="contact-title">Need help with travel or stay?</p>
        <p class="contact-name">${name}</p>
        <a href="tel:${telHref}" class="contact-link">📞 ${phone}</a>
        ${email ? `<a href="mailto:${email}" class="contact-link">✉️ ${email}</a>` : ''}
      `;
    }
  }

  /* 2. GANESH -> DOOR */
  ganeshIntro.addEventListener('click', () => {
    ganeshIntro.classList.add('hidden');
    setTimeout(() => { ganeshIntro.style.display = 'none'; }, 800);
  });

  /* 3. WAX SEAL -> OPEN DOOR + START MUSIC */
  const openDoorAndStart = () => {
    if (doorOpened) return;
    doorOpened = true;

    doorOverlay.classList.add('opened');
    body.classList.remove('locked');
    musicBtn.classList.remove('hidden');

    bgMusic.play().then(() => {
      isMusicPlaying = true;
      musicBtn.classList.add('playing');
      musicIcon.textContent = '🔊';
    }).catch(() => {
      isMusicPlaying = false;
      musicIcon.textContent = '🔇';
    });

    setTimeout(() => {
      doorOverlay.style.display = 'none';
      if (cards[0]) cards[0].classList.add('in-view');
    }, 1250);
  };

  sealWrapper.addEventListener('click', openDoorAndStart);
  sealWrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') openDoorAndStart();
  });

  let startX = null;
  sealWrapper.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    sealWrapper.setPointerCapture(e.pointerId);
  });
  sealWrapper.addEventListener('pointermove', (e) => {
    if (startX === null || doorOpened) return;
    const dx = e.clientX - startX;
    sealWrapper.style.transform = `translateX(${Math.max(-90, Math.min(90, dx))}px)`;
    if (Math.abs(dx) > 40) {
      startX = null;
      openDoorAndStart();
    }
  });
  sealWrapper.addEventListener('pointerup', () => {
    if (!doorOpened) sealWrapper.style.transform = '';
    startX = null;
  });

  /* 4. MUSIC TOGGLE */
  musicBtn.addEventListener('click', () => {
    if (isMusicPlaying) {
      bgMusic.pause();
      isMusicPlaying = false;
      musicBtn.classList.remove('playing');
      musicIcon.textContent = '🔇';
    } else {
      bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicBtn.classList.add('playing');
        musicIcon.textContent = '🔊';
      }).catch(() => alert('Add assets/audio/music.mp3 to enable music.'));
    }
  });

  /* 5. PROGRESS DOTS + SCROLL OBSERVER */
  cards.forEach((card, idx) => {
    const dot = document.createElement('button');
    dot.className = 'progress-dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('aria-label', card.dataset.title || `Slide ${idx + 1}`);
    dot.addEventListener('click', () => card.scrollIntoView({ behavior: 'smooth' }));
    progressContainer.appendChild(dot);
  });

  const dots = Array.from(document.querySelectorAll('.progress-dot'));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          const index = cards.indexOf(entry.target);
          dots.forEach((d, i) => d.classList.toggle('active', i === index));
        }
      });
    },
    { root: cardDeck, threshold: 0.35 }
  );

  cards.forEach((card) => observer.observe(card));

  /* 6. INTERACTIVE POLAROID STACK */
  const polaroidStack = document.getElementById('polaroid-stack');
  if (polaroidStack) {
    let polaroids = Array.from(polaroidStack.querySelectorAll('.polaroid'));
    const rotations = ['-4deg', '3deg', '-1.5deg'];

    const layoutPolaroids = () => {
      polaroids.forEach((card, i) => {
        card.style.zIndex = polaroids.length - i;
        card.style.transform = `translateY(${i * 8}px) scale(${1 - i * 0.04}) rotate(${rotations[i % rotations.length]})`;
        card.style.opacity = i > 2 ? 0 : 1;
      });
    };

    layoutPolaroids();

    polaroidStack.addEventListener('click', () => {
      const topCard = polaroids[0];
      topCard.style.transform = 'translateX(120%) rotate(14deg)';
      topCard.style.opacity = '0';
      setTimeout(() => {
        polaroids.push(polaroids.shift());
        layoutPolaroids();
      }, 320);
    });
  }

  /* 7. LIVE COUNTDOWN (28 JAN 2027, 6:00 PM IST) */
  const weddingDate = new Date('2027-01-28T18:00:00+05:30').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  if (cdDays) {
    const updateCountdown = () => {
      const diff = weddingDate - Date.now();
      if (diff <= 0) return;
      cdDays.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
      cdHours.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
      cdMins.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
      cdSecs.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    };
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* 8. SAVE TO CALENDAR (GOOGLE + .ICS) */
  const gcalBtn = document.getElementById('gcal-btn');
  if (gcalBtn) {
    const gcalParams = new URLSearchParams({
      action: 'TEMPLATE',
      text: 'Wedding of Sai Saswat & Sharmistha',
      dates: '20270127/20270130',
      details:
        'Jan 27: Mangalkrutya & Haldi/Mehendi (Muniguda)\n' +
        'Jan 28 (6:00 PM): Baraat & Shaadi (M.Rampur)\n' +
        'Jan 29 (7:30 PM): Reception (Muniguda)',
      location: 'Muniguda & M.Rampur, Odisha'
    });
    gcalBtn.href = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;
  }

  const icsBtn = document.getElementById('ics-btn');
  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Sai Saswat & Sharmistha//Wedding//EN',
        'BEGIN:VEVENT',
        'UID:mangalkrutya-2027@saisaswat-sharmistha',
        'DTSTART;VALUE=DATE:20270127',
        'DTEND;VALUE=DATE:20270128',
        'SUMMARY:Mangalkrutya, Haldi & Mehendi - Sai Saswat & Sharmistha',
        'LOCATION:Muniguda, Odisha',
        'END:VEVENT',
        'BEGIN:VEVENT',
        'UID:shaadi-2027@saisaswat-sharmistha',
        'DTSTART:20270128T123000Z',
        'DTEND:20270128T183000Z',
        'SUMMARY:Wedding (Shaadi) - Sai Saswat & Sharmistha',
        'LOCATION:M.Rampur, Odisha',
        'END:VEVENT',
        'BEGIN:VEVENT',
        'UID:reception-2027@saisaswat-sharmistha',
        'DTSTART:20270129T140000Z',
        'DTEND:20270129T180000Z',
        'SUMMARY:Wedding Reception - Sai Saswat & Sharmistha',
        'LOCATION:Muniguda, Odisha',
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Sai-Saswat-Sharmistha-Wedding.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /* 9. REPLAY / BACK TO TOP */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      cardDeck.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 10. SCRATCH-TO-REVEAL HEART + GOLD/SILVER CONFETTI */
  const scratchCanvas = document.getElementById('scratch-canvas');
  if (scratchCanvas) {
    const ctx = scratchCanvas.getContext('2d');
    const w = scratchCanvas.width;
    const h = scratchCanvas.height;
    let isDrawing = false;
    let revealed = false;

    const drawHeartPath = (c) => {
      c.beginPath();
      c.moveTo(120, 208);
      c.bezierCurveTo(120, 208, 16, 140, 16, 74);
      c.bezierCurveTo(16, 36, 46, 10, 80, 10);
      c.bezierCurveTo(100, 10, 114, 22, 120, 36);
      c.bezierCurveTo(126, 22, 140, 10, 160, 10);
      c.bezierCurveTo(194, 10, 224, 36, 224, 74);
      c.bezierCurveTo(224, 140, 120, 208, 120, 208);
      c.closePath();
    };

    // Draw high-shine glittery silver foil inside the heart
    // Draw high-shine glittery apricot foil inside the heart
    ctx.save();
    drawHeartPath(ctx);
    ctx.clip();

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#fff2e6');
    grad.addColorStop(0.25, '#f9c293');
    grad.addColorStop(0.5, '#fde0c4');
    grad.addColorStop(0.78, '#e8925a');
    grad.addColorStop(1, '#f7b988');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Dense apricot, champagne & white glitter specks
    for (let i = 0; i < 650; i++) {
      const r = Math.random();
      ctx.fillStyle = r > 0.62
        ? 'rgba(255, 255, 255, 0.92)'
        : r > 0.3
          ? 'rgba(255, 224, 178, 0.88)'
          : 'rgba(224, 122, 68, 0.65)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.9 + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp 4-point star glints
    ctx.fillStyle = 'rgba(255, 250, 240, 0.95)';
    for (let i = 0; i < 18; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const sr = Math.random() * 3.5 + 2;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sr);
      ctx.lineTo(sx + sr * 0.3, sy - sr * 0.3);
      ctx.lineTo(sx + sr, sy);
      ctx.lineTo(sx + sr * 0.3, sy + sr * 0.3);
      ctx.lineTo(sx, sy + sr);
      ctx.lineTo(sx - sr * 0.3, sy + sr * 0.3);
      ctx.lineTo(sx - sr, sy);
      ctx.lineTo(sx - sr * 0.3, sy - sr * 0.3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Silver glitter specks
    // for (let i = 0; i < 420; i++) {
    //   ctx.fillStyle = Math.random() > 0.45 ? 'rgba(255,255,255,0.85)' : 'rgba(130,138,148,0.65)';
    //   ctx.beginPath();
    //   ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.8 + 0.5, 0, Math.PI * 2);
    //   ctx.fill();
    // }
    // ctx.restore();

    const fireConfetti = () => {
      const confCanvas = document.getElementById('confetti-canvas');
      if (!confCanvas) return;
      const cctx = confCanvas.getContext('2d');
      confCanvas.width = confCanvas.offsetWidth;
      confCanvas.height = confCanvas.offsetHeight;

      const colors = ['#FFD700', '#E8C77B', '#FFF3B0', '#E5E7EB', '#C0C0C0', '#FFFFFF'];
      const particles = [];

      const spawnCannon = (fromLeft) => {
        for (let i = 0; i < 55; i++) {
          const angle = fromLeft
            ? -Math.PI / 2.6 + (Math.random() - 0.5) * 0.75
            : -Math.PI + Math.PI / 2.6 + (Math.random() - 0.5) * 0.75;
          const speed = Math.random() * 9 + 6;
          particles.push({
            x: fromLeft ? 10 : confCanvas.width - 10,
            y: confCanvas.height - 10,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 6 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.25,
            life: 1
          });
        }
      };

      spawnCannon(true);  // Bottom-left
      spawnCannon(false); // Bottom-right

      const animateConfetti = () => {
        cctx.clearRect(0, 0, confCanvas.width, confCanvas.height);
        let alive = false;
        particles.forEach((p) => {
          if (p.life <= 0) return;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.22; // gravity
          p.vx *= 0.99;
          p.rot += p.vrot;
          p.life -= 0.009;

          cctx.save();
          cctx.globalAlpha = Math.max(0, p.life);
          cctx.translate(p.x, p.y);
          cctx.rotate(p.rot);
          cctx.fillStyle = p.color;
          cctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          cctx.restore();
        });
        if (alive) requestAnimationFrame(animateConfetti);
      };
      animateConfetti();
    };

    const checkScratchProgress = () => {
      if (revealed) return;
      const pixels = ctx.getImageData(0, 0, w, h).data;
      let cleared = 0;
      let total = 0;
      for (let i = 3; i < pixels.length; i += 32) {
        total++;
        if (pixels[i] === 0) cleared++;
      }
      // Heart fills ~55% of the rectangle, so > 68% transparent total means ~45% of heart scratched
      if (cleared / total > 0.68) {
        revealed = true;
        scratchCanvas.style.opacity = '0';
        const shine = document.getElementById('heart-shine');
        if (shine) shine.style.opacity = '0';
        scratchCanvas.style.pointerEvents = 'none';
        const hint = document.getElementById('scratch-hint');
        if (hint) hint.textContent = '✨ Date Revealed! ✨';
        fireConfetti();
      }
    };

    const scratchAt = (e) => {
      const rect = scratchCanvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * w;
      const y = ((e.clientY - rect.top) / rect.height) * h;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    };

    scratchCanvas.addEventListener('pointerdown', (e) => {
      isDrawing = true;
      scratchCanvas.setPointerCapture(e.pointerId);
      scratchAt(e);
    });
    scratchCanvas.addEventListener('pointermove', (e) => {
      if (!isDrawing || revealed) return;
      scratchAt(e);
    });
    scratchCanvas.addEventListener('pointerup', () => {
      isDrawing = false;
      checkScratchProgress();
    });
  }

  /* 11. CONFIGURABLE FALLING PETALS (ROSE & MARIGOLD) */
  const petalPalettes = {
    rose: ['#d91e41', '#f472b6', '#be123c', '#fda4af', '#fb7185', '#ffe4e6'],
    marigold: ['#fbbf24', '#f59e0b', '#ea580c', '#fde047', '#f97316']
  };

  document.querySelectorAll('.petal-layer').forEach((layer) => {
    if (layer.dataset.enabled === 'false') return;
    const type = layer.dataset.petals || 'rose';
    const count = parseInt(layer.dataset.intensity, 10) || 20;
    const colors = petalPalettes[type] || petalPalettes.rose;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      const size = Math.random() * 8 + 8;
      p.style.width = `${size}px`;
      p.style.height = `${size * 1.25}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDuration = `${Math.random() * 5 + 5.5}s`;
      p.style.animationDelay = `${Math.random() * 6}s`;
      layer.appendChild(p);
    }
  });

  /* 12. HOLI YELLOW POWDER THROW (HALDI CARD) */
  const holiCanvas = document.querySelector('.holi-canvas');
  if (holiCanvas && holiCanvas.dataset.holi !== 'false') {
    const triggerHoliBurst = () => {
      const hctx = holiCanvas.getContext('2d');
      holiCanvas.width = holiCanvas.offsetWidth;
      holiCanvas.height = holiCanvas.offsetHeight;

      const yellowShades = ['rgba(250, 204, 21,', 'rgba(245, 158, 11,', 'rgba(253, 224, 71,', 'rgba(234, 179, 8,'];
      const puffs = [];

      const throwFrom = (fromLeft) => {
        for (let i = 0; i < 42; i++) {
          const angle = fromLeft
            ? -Math.PI / 3.2 + (Math.random() - 0.5) * 0.9
            : -Math.PI + Math.PI / 3.2 + (Math.random() - 0.5) * 0.9;
          const speed = Math.random() * 7 + 3;
          puffs.push({
            x: fromLeft ? 0 : holiCanvas.width,
            y: holiCanvas.height * 0.78,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            r: Math.random() * 16 + 6,
            color: yellowShades[Math.floor(Math.random() * yellowShades.length)],
            alpha: Math.random() * 0.45 + 0.35
          });
        }
      };

      throwFrom(true);
      throwFrom(false);

      const animateHoli = () => {
        hctx.clearRect(0, 0, holiCanvas.width, holiCanvas.height);
        let active = false;
        puffs.forEach((p) => {
          if (p.alpha <= 0.01) return;
          active = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy = p.vy * 0.96 + 0.06;
          p.r += 0.35;
          p.alpha -= 0.009;

          hctx.beginPath();
          hctx.fillStyle = `${p.color} ${Math.max(0, p.alpha)})`;
          hctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          hctx.fill();
        });
        if (active) requestAnimationFrame(animateHoli);
      };
      animateHoli();
    };

    const haldiSlide = holiCanvas.closest('.card-slide');
    if (haldiSlide) {
      let holiPlayed = false;
      const holiObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !holiPlayed) {
            holiPlayed = true;
            setTimeout(triggerHoliBurst, 350);
          }
        });
      }, { root: cardDeck, threshold: 0.45 });
      holiObserver.observe(haldiSlide);
    }
  }

  /* 13. SAVE CARD: CALENDAR DROPDOWN + RSVP MODAL */
  const calToggleBtn = document.getElementById('cal-toggle-btn');
  const calOptions = document.getElementById('cal-options');
  if (calToggleBtn && calOptions) {
    calToggleBtn.addEventListener('click', () => {
      const isOpen = calOptions.classList.toggle('open');
      calToggleBtn.setAttribute('aria-expanded', isOpen);
    });
  }

  const rsvpModal = document.getElementById('rsvp-modal');
  const rsvpOpenBtn = document.getElementById('rsvp-open-btn');
  const rsvpCloseBtn = document.getElementById('rsvp-close-btn');
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpStatus = document.getElementById('rsvp-status');
  const rsvpSubmitBtn = document.getElementById('rsvp-submit-btn');
  const selectAllBox = document.getElementById('rsvp-select-all');
  const eventBoxes = Array.from(document.querySelectorAll('input[name="events"]'));

  // Paste your deployed Google Apps Script Web App URL (ends with /exec)
  const RSVP_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz0_rHrqt-aq0c9-5a07W3x3VjszeMxvGrTHZflTHam6h5UYEvi3FzGAKxk2svOGgeD/exec';

  if (rsvpOpenBtn && rsvpModal) {
    rsvpOpenBtn.addEventListener('click', () => rsvpModal.classList.add('open'));
    rsvpCloseBtn.addEventListener('click', () => rsvpModal.classList.remove('open'));
    rsvpModal.addEventListener('click', (e) => {
      if (e.target === rsvpModal) rsvpModal.classList.remove('open');
    });
  }

  // Sync "Select All" with individual event checkboxes
  if (selectAllBox && eventBoxes.length) {
    selectAllBox.addEventListener('change', () => {
      eventBoxes.forEach((cb) => { cb.checked = selectAllBox.checked; });
    });

    eventBoxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        selectAllBox.checked = eventBoxes.every((box) => box.checked);
      });
    });
  }

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('rsvp-name').value.trim();
      const phone = document.getElementById('rsvp-phone').value.trim();

      // Default to 'Reception' for ff/of; require checklist selection for 'all'
      let events = activeGroup.defaultEvent;
      if (activeGroup.showChecklist) {
        const selectedEvents = eventBoxes.filter((cb) => cb.checked).map((cb) => cb.value);
        if (selectedEvents.length === 0) {
          rsvpStatus.textContent = 'Please select at least one event.';
          return;
        }
        events = selectedEvents.join(', ');
      }

      rsvpSubmitBtn.disabled = true;
      rsvpSubmitBtn.textContent = 'Sending...';
      rsvpStatus.textContent = '';

      if (!RSVP_SCRIPT_URL || RSVP_SCRIPT_URL.includes('PASTE_YOUR')) {
        rsvpStatus.textContent = '⚠️ Paste your Apps Script /exec URL in js/app.js first.';
        rsvpSubmitBtn.disabled = false;
        rsvpSubmitBtn.textContent = 'Confirm Attendance';
        return;
      }

      try {
        await fetch(RSVP_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ name, phone, events })
        });
        rsvpStatus.textContent = '🎉 Thank you! Your RSVP is confirmed.';
        rsvpForm.reset();
        setTimeout(() => rsvpModal.classList.remove('open'), 1600);
      } catch (err) {
        rsvpStatus.textContent = 'Something went wrong. Please try again.';
      } finally {
        rsvpSubmitBtn.disabled = false;
        rsvpSubmitBtn.textContent = 'Confirm Attendance';
      }
    });
  }

  /* 14. LAST CARD: TRAVEL & CONTACT DRAWER (TAP SUPPORT FOR MOBILE) */
  const travelWrap = document.getElementById('travel-drawer-wrap');
  const travelTrigger = document.getElementById('travel-trigger');
  const travelClose = document.getElementById('travel-close');

  if (travelWrap && travelTrigger) {
    travelTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      travelWrap.classList.toggle('open');
    });
    if (travelClose) {
      travelClose.addEventListener('click', (e) => {
        e.stopPropagation();
        travelWrap.classList.remove('open');
      });
    }
    document.addEventListener('click', (e) => {
      if (!travelWrap.contains(e.target)) {
        travelWrap.classList.remove('open');
      }
    });
  }
});
