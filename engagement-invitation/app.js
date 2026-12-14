/**
 * Peter & Princi — Indian Christian Marriage Ceremony & Reception
 * Client-side script:
 * - Live Countdown to December 28, 2026, 3:00 PM IST
 * - Interactive Celebration Chime (Web Audio Synthesizer)
 * - Peaceful Tamil Wedding Karaoke Player ("Aasirvathiyum Karthare")
 * - Ambient HTML5 Canvas Falling Snowflakes & Winter Celebration Blast
 * - Save to Calendar (Google Calendar & RFC 5545 .ics download)
 * - Mobile Quick Share & Clipboard Utilities
 */

document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initPetalCanvas();
  initCalendarButtons();
  initWebAudioHymn();
  initEnvelopeOpen();
  initShareAndClipboard();
});

/* ==========================================================================
   1. Live Countdown Timer
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('countDays');
  const hoursEl = document.getElementById('countHours');
  const minutesEl = document.getElementById('countMinutes');
  const secondsEl = document.getElementById('countSeconds');

  // Auspicious Date: December 28, 2026, 3:00 PM IST (UTC+05:30)
  const countdownGrid = document.getElementById('countdownGrid');
  const targetIso = (countdownGrid && countdownGrid.dataset.target) || '2026-12-28T15:00:00+05:30';
  const targetDate = new Date(targetIso).getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minutesEl) minutesEl.textContent = '00';
      if (secondsEl) secondsEl.textContent = '00';
      const note = document.querySelector('.countdown-target-note');
      if (note) note.textContent = '✝ The Sacred Wedding Celebration is Underway! ✝';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* ==========================================================================
   2. Ambient Falling Snowflakes & Winter Celebratory Blast Canvas
   ========================================================================== */
let celebrationParticles = [];
let stardustParticles = [];

function spawnStardustTrail(originX, originY) {
  const starColors = ['#FFF8DC', '#FFE082', '#D4AF37', '#FFFFFF', '#F7D060'];
  const count = window.innerWidth < 680 ? 5 : 8;
  for (let i = 0; i < count; i++) {
    stardustParticles.push({
      x: originX + (Math.random() - 0.5) * 34,
      y: originY + (Math.random() - 0.5) * 28,
      vx: (Math.random() - 0.7) * 2.2,
      vy: (Math.random() - 0.3) * 1.8 + 0.4,
      size: Math.random() * 4.5 + 2.2,
      color: starColors[Math.floor(Math.random() * starColors.length)],
      isStar: Math.random() > 0.45,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.12,
      alpha: 1,
      decay: Math.random() * 0.022 + 0.014
    });
  }
}

function launchCelebrationBlast(originX, originY) {
  const count = window.innerWidth < 680 ? 110 : 180;
  const cx = originX || window.innerWidth / 2;
  const cy = originY || window.innerHeight * 0.45;

  // Winter Christmas-Season Wedding Festive Colors: Pine Green, Holly Crimson, Champagne Gold & Frost White
  const blastColors = [
    '#1D5540', '#2E7358', '#9E2135', '#C43147', '#C8A24B', '#E6C775', '#FFFFFF', '#DCE9F5', '#123B2D'
  ];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 14 + 4;
    const size = Math.random() * 10 + 6;
    const isRibbon = Math.random() > 0.35;

    celebrationParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity - (Math.random() * 6 + 4), // strong upward festive blast
      size: size,
      color: blastColors[Math.floor(Math.random() * blastColors.length)],
      isRibbon: isRibbon,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.3,
      alpha: 1,
      decay: Math.random() * 0.007 + 0.004,
      gravity: 0.20
    });
  }
}

function drawSnowflakeCrystal(ctx, radius) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    ctx.moveTo(0, 0);
    ctx.lineTo(cos * radius, sin * radius);

    // Delicate side branches on each snowflake arm
    const branchDist = radius * 0.58;
    const branchLen = radius * 0.28;
    const bx = cos * branchDist;
    const by = sin * branchDist;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(angle - 0.55) * branchLen, by + Math.sin(angle - 0.55) * branchLen);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(angle + 0.55) * branchLen, by + Math.sin(angle + 0.55) * branchLen);
  }
  ctx.stroke();
}

function initPetalCanvas() {
  const canvas = document.getElementById('petalCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Gentle December snowfall: soft snow orbs + crystalline 6-pointed snowflakes
  const snowCount = Math.min(80, Math.max(46, Math.floor(window.innerWidth / 12)));
  const snowflakes = [];

  for (let i = 0; i < snowCount; i++) {
    const isCrystal = i % 3 === 0;
    snowflakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: isCrystal ? Math.random() * 5.5 + 5.5 : Math.random() * 3.2 + 2.2,
      speedY: Math.random() * 0.85 + 0.55,
      swayAmp: Math.random() * 0.8 + 0.35,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: Math.random() * 0.02 + 0.008,
      angle: Math.random() * Math.PI * 2,
      angularSpeed: (Math.random() - 0.5) * 0.015,
      isCrystal: isCrystal,
      alpha: isCrystal ? Math.random() * 0.28 + 0.62 : Math.random() * 0.3 + 0.6
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // 1. Ambient falling December snow & frost crystals
    for (let s of snowflakes) {
      s.y += s.speedY;
      s.phase += s.phaseSpeed;
      s.angle += s.angularSpeed;
      s.x += Math.sin(s.phase) * s.swayAmp;

      if (s.y > height + 20) {
        s.y = -20;
        s.x = Math.random() * width;
      }
      if (s.x > width + 20) s.x = -20;
      if (s.x < -20) s.x = width + 20;

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.translate(s.x, s.y);

      if (s.isCrystal) {
        ctx.rotate(s.angle);
        // Subtle icy-slate halo + bright snow stroke so crystals read cleanly over light cards
        ctx.strokeStyle = 'rgba(130, 168, 198, 0.55)';
        ctx.lineWidth = 2.1;
        ctx.lineCap = 'round';
        drawSnowflakeCrystal(ctx, s.size);

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.15;
        drawSnowflakeCrystal(ctx, s.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, s.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(138, 174, 202, 0.42)';
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Santa Sleigh Glowing Golden Stardust Trail
    for (let i = stardustParticles.length - 1; i >= 0; i--) {
      const sp = stardustParticles[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.rot += sp.vRot;
      sp.alpha -= sp.decay;

      if (sp.alpha <= 0) {
        stardustParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, sp.alpha);
      ctx.translate(sp.x, sp.y);
      ctx.rotate(sp.rot);
      ctx.fillStyle = sp.color;
      if (sp.isStar) {
        const r = sp.size * 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
        ctx.quadraticCurveTo(0, 0, -r, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, sp.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Celebratory Blast Confetti & Sparkles
    for (let i = celebrationParticles.length - 1; i >= 0; i--) {
      const cp = celebrationParticles[i];
      cp.x += cp.vx;
      cp.y += cp.vy;
      cp.vy += cp.gravity;
      cp.vx *= 0.98; // gentle air resistance
      cp.rot += cp.vRot;
      cp.alpha -= cp.decay;

      if (cp.alpha <= 0 || cp.y > height + 30) {
        celebrationParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, cp.alpha);
      ctx.translate(cp.x, cp.y);
      ctx.rotate(cp.rot);
      ctx.fillStyle = cp.color;

      if (cp.isRibbon) {
        ctx.fillRect(-cp.size * 0.5, -cp.size * 0.25, cp.size, cp.size * 0.5);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, cp.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   "Aasirvathiyum Karthare (Karaoke)" — Audio Playback Engine
   - Plays the karaoke audio track (MP3 / M4A / AAC formats)
   - Autoplays when user opens invitation / first interaction
   - Loops continuously as long as the user stays on the page
   ========================================================================== */
let sharedAudioCtx = null;
function getAudioContext() {
  if (!sharedAudioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      sharedAudioCtx = new AudioContext();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

function initWebAudioHymn() {
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const bgAudioEl = document.getElementById('bgMusicAudio');
  const label = document.getElementById('musicLabelText');

  let isPlaying = false;

  function updateUI(playing) {
    isPlaying = playing;
    if (musicToggleBtn) {
      if (playing) {
        musicToggleBtn.classList.add('playing');
      } else {
        musicToggleBtn.classList.remove('playing');
      }
    }
    if (label) {
      label.textContent = playing ? 'Music' : 'Hymn';
    }
  }

  function startMusic(notifyOnPlay = false) {
    if (!bgAudioEl) return;
    bgAudioEl.volume = 0.85;

    const promise = bgAudioEl.play();
    if (promise !== undefined) {
      promise.then(() => {
        updateUI(true);
        if (notifyOnPlay) {
          showToast('♫ Playing: Aasirvathiyum Karthare (Karaoke)');
        }
      }).catch((err) => {
        console.log('Playback waiting for user gesture or audio file:', err);
        updateUI(false);
        if (notifyOnPlay) {
          showToast('Audio file not found yet (add aasirvathiyum-karthare-karaoke.mp3)');
        }
      });
    } else {
      updateUI(true);
    }
  }

  function pauseMusic() {
    if (!bgAudioEl) return;
    bgAudioEl.pause();
    updateUI(false);
  }

  function toggleMusic() {
    if (!bgAudioEl) return;
    if (bgAudioEl.paused) {
      startMusic(true);
    } else {
      pauseMusic();
      showToast('Music paused');
    }
  }

  if (bgAudioEl) {
    bgAudioEl.addEventListener('play', () => updateUI(true));
    bgAudioEl.addEventListener('pause', () => updateUI(false));
    bgAudioEl.addEventListener('ended', () => {
      bgAudioEl.currentTime = 0;
      bgAudioEl.play().catch(() => {});
    });
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }

  // --- AUTOMATIC PLAYBACK (Seamless Autoplay & First-Gesture Unlock) ---
  setTimeout(() => {
    try {
      startMusic();
    } catch (e) {}
  }, 400);

  function unlockAudioOnGesture() {
    if (bgAudioEl && bgAudioEl.paused) {
      startMusic();
    }
    window.removeEventListener('pointerdown', unlockAudioOnGesture);
    window.removeEventListener('touchstart', unlockAudioOnGesture);
    window.removeEventListener('scroll', unlockAudioOnGesture);
    window.removeEventListener('click', unlockAudioOnGesture);
  }

  window.addEventListener('pointerdown', unlockAudioOnGesture, { passive: true });
  window.addEventListener('touchstart', unlockAudioOnGesture, { passive: true });
  window.addEventListener('scroll', unlockAudioOnGesture, { passive: true });
  window.addEventListener('click', unlockAudioOnGesture, { passive: true });

  window.startShowersMusic = startMusic;
  window.pauseShowersMusic = pauseMusic;
}

/* ==========================================================================
   Envelope Open, Celebratory Blast & Sound Effect
   ========================================================================== */
function playCelebrationChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Harmonious triumphant G Major chord arpeggio (G4, B4, D5, G5)
    const notes = [392.00, 493.88, 587.33, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);

      gain.gain.setValueAtTime(0.001, now + idx * 0.07);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.07 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 1.1);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 1.2);
    });
  } catch (err) {
    console.warn('Chime note:', err);
  }
}

function buildDiagonalWipeClip(t) {
  if (t <= 0) {
    return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  }
  if (t <= 1) {
    const xPct = (t * 100).toFixed(2);
    const yPct = ((1 - t) * 100).toFixed(2);
    return `polygon(0% 0%, 100% 0%, 100% 100%, ${xPct}% 100%, 0% ${yPct}%)`;
  }
  if (t < 2) {
    const xPct = ((t - 1) * 100).toFixed(2);
    const yPct = ((2 - t) * 100).toFixed(2);
    return `polygon(${xPct}% 0%, 100% 0%, 100% ${yPct}%)`;
  }
  return 'polygon(100% 0%, 100% 0%, 100% 0%)';
}

function initEnvelopeOpen() {
  const overlay = document.getElementById('envelopeOverlay');
  const openBtn = document.getElementById('openInvitationBtn');
  const sleighEl = document.getElementById('santaSleighWipe');
  if (!overlay || !openBtn) return;

  function handleOpen(e) {
    if (overlay.dataset.wiping === 'true' || overlay.classList.contains('opened')) return;
    overlay.dataset.wiping = 'true';

    let cx = window.innerWidth / 2;
    let cy = window.innerHeight * 0.45;
    if (e) {
      if (e.clientX) {
        cx = e.clientX;
        cy = e.clientY;
      } else if (e.touches && e.touches[0]) {
        cx = e.touches[0].clientX;
        cy = e.touches[0].clientY;
      }
    }

    // 1. Play celebratory opening chime & subtle button burst
    playCelebrationChime();
    launchCelebrationBlast(cx, cy);

    // 2. Immediately start "Aasirvathiyum Karthare (Karaoke)" continuous loop
    if (typeof window.startShowersMusic === 'function') {
      window.startShowersMusic();
    }

    // 3. Santa & Reindeer Sleigh Diagonal Curtain Wipe (Bottom-Left -> Top-Right, ~1.65s)
    overlay.classList.add('opening');

    if (!sleighEl) {
      overlay.classList.add('opened');
      overlay.style.display = 'none';
      showToast("❄️ Welcome to Peter & Princi's Winter Wedding Celebration!");
      return;
    }

    const W = window.innerWidth;
    const H = window.innerHeight;
    sleighEl.style.display = 'block';
    const sleighW = sleighEl.offsetWidth || (W < 680 ? 285 : 390);
    const sleighH = sleighEl.offsetHeight || (W < 680 ? 118 : 161);

    // Start offscreen bottom-left, finish offscreen top-right
    const startX = -sleighW * 0.72;
    const startY = H + sleighH * 0.55;
    const endX = W + sleighW * 0.65;
    const endY = -sleighH * 0.65;
    const angleDeg = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);
    const duration = W < 680 ? 5800 : 5000;
    const startTime = performance.now();

    function stepSleighWipe(now) {
      const raw = Math.min(1, (now - startTime) / duration);
      // Smooth sine-in-out glide for magical sleigh motion
      const eased = -(Math.cos(Math.PI * raw) - 1) / 2;

      const curX = startX + (endX - startX) * eased;
      const curY = startY + (endY - startY) * eased;

      // Position sleigh centered at (curX, curY), tilted along flight path
      const tx = curX - sleighW * 0.5;
      const ty = curY - sleighH * 0.5;
      sleighEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(1)}deg)`;

      // Diagonal curtain wipe right behind the sleigh's tail
      const trailX = curX - Math.cos((angleDeg * Math.PI) / 180) * (sleighW * 0.28);
      const trailY = curY - Math.sin((angleDeg * Math.PI) / 180) * (sleighW * 0.28);
      const diagT = (trailX / Math.max(1, W)) + (1 - trailY / Math.max(1, H));
      const clipPoly = buildDiagonalWipeClip(diagT);
      overlay.style.webkitClipPath = clipPoly;
      overlay.style.clipPath = clipPoly;

      // Emit glowing golden stardust trail behind the sleigh
      spawnStardustTrail(trailX, trailY);

      if (raw < 1) {
        requestAnimationFrame(stepSleighWipe);
      } else {
        sleighEl.style.display = 'none';
        overlay.classList.add('opened');
        overlay.style.display = 'none';
        launchCelebrationBlast(W * 0.5, H * 0.35);
        showToast("❄️ Welcome to Peter & Princi's Winter Wedding Celebration!");
      }
    }

    requestAnimationFrame(stepSleighWipe);
  }

  openBtn.addEventListener('click', handleOpen);
  openBtn.addEventListener('touchend', (e) => {
    e.preventDefault();
    handleOpen(e);
  });
}



/* ==========================================================================
   6. Calendar Integration (.ics file & Google Calendar)
   ========================================================================== */
function initCalendarButtons() {
  const gCalBtn = document.getElementById('addToGCalBtn');
  const icsBtn = document.getElementById('downloadIcsBtn');
  const heroCalBtn = document.getElementById('heroCalendarBtn');

  const title = encodeURIComponent("Wedding & Reception: Peter & Princi");
  const details = encodeURIComponent(
    "You are cordially invited to celebrate the Christian Marriage & Reception of Peter & Princi under God's divine grace.\n\n" +
    "Date: Monday, December 28, 2026\n" +
    "Wedding (3:00 PM IST): CSI All Saints Church, Mahalingapuram, Pollachi — https://maps.app.goo.gl/1Vx69NMCk6gGWAJP7\n" +
    "Reception (6:00 PM – 9:00 PM IST): GK Mahal, Somavarapatti, Pethappampatti — https://maps.app.goo.gl/1erMBnWdriLoUxV68\n\n" +
    "'The Lord bless you and keep you.' — Numbers 6:24"
  );
  const location = encodeURIComponent("CSI All Saints Church, Pollachi & GK Mahal, Pethappampatti, Tamil Nadu");
  
  // 3:00 PM - 9:00 PM IST on Dec 28, 2026 = 9:30 AM - 3:30 PM UTC
  const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20261228T093000Z/20261228T153000Z&details=${details}&location=${location}`;

  const mobileCalBtn = document.getElementById('mobileCalendarBtn');

  if (gCalBtn) {
    gCalBtn.addEventListener('click', () => window.open(gCalUrl, '_blank', 'noopener,noreferrer'));
  }
  if (heroCalBtn) {
    heroCalBtn.addEventListener('click', () => window.open(gCalUrl, '_blank', 'noopener,noreferrer'));
  }
  if (mobileCalBtn) {
    mobileCalBtn.addEventListener('click', () => window.open(gCalUrl, '_blank', 'noopener,noreferrer'));
  }
  if (icsBtn) {
    icsBtn.addEventListener('click', downloadIcsFile);
  }
}

function downloadIcsFile() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Peter & Princi//Christian Wedding & Reception//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:wedding-peter-princi-20261228@csichurch',
    'DTSTAMP:20261210T000000Z',
    'DTSTART:20261228T093000Z',
    'DTEND:20261228T153000Z',
    'SUMMARY:Wedding & Reception: Peter & Princi',
    'DESCRIPTION:Christian Marriage of Peter & Princi\\nWedding (3:00 PM): CSI All Saints Church\\, Pollachi\\nReception (6:00 PM - 9:00 PM): GK Mahal\\, Pethappampatti.',
    'LOCATION:CSI All Saints Church\\, Pollachi & GK Mahal\\, Pethappampatti\\, Tamil Nadu',
    'GEO:10.672628;77.012186',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Peter-and-Princi-Wedding.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast('Wedding event saved (.ics file downloaded)!');
}

/* ==========================================================================
   7. Sharing & Clipboard Helpers
   ========================================================================== */
function initShareAndClipboard() {
  const copyWeddingAddressBtn = document.getElementById('copyWeddingAddressBtn');
  const copyReceptionAddressBtn = document.getElementById('copyReceptionAddressBtn');
  const nativeShareBtn = document.getElementById('nativeShareBtn');
  const copyInviteLinkBtn = document.getElementById('copyInviteLinkBtn');
  const mobileShareBtn = document.getElementById('mobileShareBtn');

  function bindCopyButton(btn, textElId, copyValue, toastMessage) {
    if (!btn) return;
    btn.addEventListener('click', () => {
      copyToClipboard(copyValue, toastMessage);
      const labelEl = document.getElementById(textElId);
      if (labelEl) {
        const orig = labelEl.textContent;
        labelEl.textContent = 'Copied!';
        setTimeout(() => { labelEl.textContent = orig; }, 2000);
      }
    });
  }

  bindCopyButton(
    copyWeddingAddressBtn,
    'copyWeddingAddressText',
    'CSI All Saints Church, Mahalingapuram, Pollachi, Tamil Nadu 642002 (https://maps.app.goo.gl/1Vx69NMCk6gGWAJP7)',
    'Wedding church address copied!'
  );

  bindCopyButton(
    copyReceptionAddressBtn,
    'copyReceptionAddressText',
    'GK Mahal, TMS Nagar, Somavarapatti, Pethappampatti, Tamil Nadu 642205 (https://maps.app.goo.gl/1erMBnWdriLoUxV68)',
    'Reception venue address copied!'
  );

  function openWhatsAppShare() {
    try {
      const isFileProto = window.location.protocol === 'file:';
      const shareUrl = isFileProto ? 'https://peter-princi-wedding.com' : window.location.href;

      const msg = `*Marriage Invitation - Peter & Princi*\n\n` +
        `✝ Praise the Lord! ✝\n` +
        `With joyful hearts and the blessings of our elders, we cordially invite you to celebrate our Wedding and Reception.\n\n` +
        `📅 *Date:* Monday, December 28, 2026\n` +
        `⛪ *Wedding Ceremony (3:00 PM):* CSI All Saints Church, Pollachi\n` +
        `📍 *Wedding Map:* https://maps.app.goo.gl/1Vx69NMCk6gGWAJP7\n\n` +
        `🎉 *Reception (6:00 PM – 9:00 PM):* GK Mahal, Pethappampatti\n` +
        `📍 *Reception Map:* https://maps.app.goo.gl/1erMBnWdriLoUxV68\n\n` +
        `"The Lord bless you and keep you." — Numbers 6:24\n\n` +
        `View invitation: ${shareUrl}`;

      const waUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
      const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        window.location.href = waUrl;
      }
    } catch (err) {
      console.warn('WhatsApp share note:', err);
    }
  }

  function shareInvite() {
    try {
      const isFileProto = window.location.protocol === 'file:';
      const shareUrl = isFileProto ? 'https://peter-princi-wedding.com' : window.location.href;
      const isHttps = window.location.protocol === 'https:';

      if (navigator.share && isHttps && !isFileProto) {
        navigator.share({
          title: "Peter & Princi | Marriage Invitation",
          text: "With joyful hearts, you are warmly invited to the Christian Wedding & Reception of Peter & Princi on Monday, December 28, 2026. Wedding at 3:00 PM (CSI All Saints Church, Pollachi) & Reception 6:00 PM – 9:00 PM (GK Mahal).",
          url: shareUrl
        }).catch((err) => {
          if (err.name !== 'AbortError') {
            openWhatsAppShare();
          }
        });
      } else {
        openWhatsAppShare();
      }
    } catch (e) {
      openWhatsAppShare();
    }
  }

  if (nativeShareBtn) nativeShareBtn.addEventListener('click', openWhatsAppShare);
  if (mobileShareBtn) mobileShareBtn.addEventListener('click', shareInvite);

  if (copyInviteLinkBtn) {
    copyInviteLinkBtn.addEventListener('click', () => {
      copyToClipboard(window.location.href, 'Invitation web link copied!');
      const copyInviteText = document.getElementById('copyInviteText');
      if (copyInviteText) {
        const orig = copyInviteText.textContent;
        copyInviteText.textContent = 'Link Copied!';
        setTimeout(() => { copyInviteText.textContent = orig; }, 2000);
      }
    });
  }
}

function copyToClipboard(text, successMessage) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMessage || 'Copied!');
    }).catch(() => {
      fallbackCopy(text, successMessage);
    });
  } else {
    fallbackCopy(text, successMessage);
  }
}

function fallbackCopy(text, successMessage) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(successMessage || 'Copied!');
  } catch (err) {
    showToast('Failed to copy');
  }
  document.body.removeChild(textArea);
}

/* ==========================================================================
   8. Floating Toast Notification Banner
   ========================================================================== */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
