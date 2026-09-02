// ==========================================================================
// Web Audio API Sound System (Retro / Mechanical Terminal SFX)
// ==========================================================================
class SoundSystem {
  constructor() {
    this.ctx = null;
    // Default to OFF on first visit (autoplay compliant), load saved preference
    const saved = localStorage.getItem('portfolio_sfx_enabled');
    this.enabled = saved === 'true';
    this.lastHoverTime = 0;
    this.revealedSections = new Set();
    this.isTouch = false;

    // Track touch interactions to prevent synthetic mouse hover audio on mobile
    window.addEventListener('touchstart', () => {
      this.isTouch = true;
    }, { passive: true });

    window.addEventListener('mousemove', () => {
      this.isTouch = false;
    }, { passive: true });
  }

  initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('portfolio_sfx_enabled', this.enabled ? 'true' : 'false');
    if (this.enabled) {
      this.initContext();
      this.playClick();
    }
    this.updateUI();
    return this.enabled;
  }

  updateUI() {
    const toggleBtn = document.getElementById('soundToggle');
    const iconMuted = document.getElementById('soundIconMuted');
    const iconActive = document.getElementById('soundIconActive');
    const tooltip = document.getElementById('soundTooltip');

    if (!toggleBtn) return;

    if (this.enabled) {
      toggleBtn.classList.add('sound-on');
      toggleBtn.setAttribute('aria-label', 'Sound Effects: Enabled (Click to mute)');
      if (iconMuted) iconMuted.style.display = 'none';
      if (iconActive) iconActive.style.display = 'block';
      if (tooltip) tooltip.textContent = 'SFX: ON';
    } else {
      toggleBtn.classList.remove('sound-on');
      toggleBtn.setAttribute('aria-label', 'Sound Effects: Disabled (Click to enable)');
      if (iconMuted) iconMuted.style.display = 'block';
      if (iconActive) iconActive.style.display = 'none';
      if (tooltip) tooltip.textContent = 'SFX: OFF';
    }
  }

  // 1. Subtle Hover Tick (subtle 20ms sine blip at 1100Hz -> 650Hz)
  playHover() {
    if (!this.enabled || this.isTouch) return;
    const now = Date.now();
    if (now - this.lastHoverTime < 60) return; // Debounce 60ms
    this.lastHoverTime = now;

    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1100, t);
      osc.frequency.exponentialRampToValueAtTime(650, t + 0.02);

      gain.gain.setValueAtTime(0.035, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.02);
    } catch (e) {}
  }

  // 2. Mechanical Click / Confirm (tactile mechanical key switch thock, 45ms)
  playClick() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(340, t);
      osc1.frequency.exponentialRampToValueAtTime(80, t + 0.045);

      osc2.type = 'square';
      osc2.frequency.setValueAtTime(820, t);
      osc2.frequency.exponentialRampToValueAtTime(220, t + 0.02);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 0.045);
      osc2.stop(t + 0.045);
    } catch (e) {}
  }

  // 3. Terminal Mechanical Typing (character clack with subtle organic pitch variation)
  playType() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      const freq = 680 + (Math.random() * 240 - 120);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.02);

      gain.gain.setValueAtTime(0.03, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.02);
    } catch (e) {}
  }

  // 4. Section Reveal Blip (futuristic boot blip, 180ms)
  playReveal() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.exponentialRampToValueAtTime(740, t + 0.16);

      gain.gain.setValueAtTime(0.05, t);
      gain.gain.linearRampToValueAtTime(0.07, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.18);
    } catch (e) {}
  }

  // 5. Dino Jump (retro 8-bit upward leap, 95ms)
  playJump() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(580, t + 0.095);

      gain.gain.setValueAtTime(0.075, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.095);
    } catch (e) {}
  }

  // 6. Dino Game Over (retro 8-bit descending crash buzz, 240ms)
  playGameOver() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.linearRampToValueAtTime(180, t + 0.09);
      osc.frequency.linearRampToValueAtTime(65, t + 0.24);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.24);
    } catch (e) {}
  }
}

const soundSystem = new SoundSystem();

// ==========================================================================
// Theme Management System (Dark / Light Mode)
// ==========================================================================
class ThemeSystem {
  constructor() {
    let saved = 'dark';
    try {
      saved = localStorage.getItem('portfolio_theme') || 'dark';
    } catch (e) {}
    this.theme = saved === 'light' ? 'light' : 'dark';
    this.applyTheme(this.theme, false);
  }

  applyTheme(theme, save = true) {
    this.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.theme);
    if (save) {
      try {
        localStorage.setItem('portfolio_theme', this.theme);
      } catch (e) {}
    }
    this.updateUI();
  }

  toggle() {
    const next = this.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme(next, true);
    return this.theme;
  }

  updateUI() {
    const themeBtn = document.getElementById('themeToggle');
    const sunIcon = document.getElementById('themeIconSun');
    const moonIcon = document.getElementById('themeIconMoon');
    const tooltip = document.getElementById('themeTooltip');

    if (!themeBtn) return;

    if (this.theme === 'light') {
      themeBtn.setAttribute('aria-label', 'Theme: Light (Click for Dark Mode)');
      if (sunIcon) sunIcon.style.display = 'block';
      if (moonIcon) moonIcon.style.display = 'none';
      if (tooltip) tooltip.textContent = 'THEME: LIGHT';
    } else {
      themeBtn.setAttribute('aria-label', 'Theme: Dark (Click for Light Mode)');
      if (sunIcon) sunIcon.style.display = 'none';
      if (moonIcon) moonIcon.style.display = 'block';
      if (tooltip) tooltip.textContent = 'THEME: DARK';
    }
  }
}

const themeSystem = new ThemeSystem();

// ==========================================================================
// Gravity Mode Physics Easter Egg (Viewport Scope, Matter.js, Drag & Throw)
// ==========================================================================
class GravitySystem {
  constructor() {
    this.isActive = false;
    this.isResetting = false;
    this.engine = null;
    this.items = [];
    this.animFrameId = null;
    this.activeDrag = null;
    this.inactivityTimer = null;

    // Bound drag handlers
    this.handlePointerDown = this.onPointerDown.bind(this);
    this.handlePointerMove = this.onPointerMove.bind(this);
    this.handlePointerUp = this.onPointerUp.bind(this);

    // Auto-reset when visitor scrolls or resizes window
    this.handleScrollOrResize = () => {
      if (this.isActive && !this.isResetting) {
        this.reset((msg) => {
          if (window.terminalPrintOutput) window.terminalPrintOutput(msg);
        });
      }
    };

    window.addEventListener('scroll', this.handleScrollOrResize, { passive: true });
    window.addEventListener('resize', this.handleScrollOrResize, { passive: true });
  }

  loadMatter() {
    if (window.Matter) return Promise.resolve(window.Matter);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js';
      script.crossOrigin = 'anonymous';
      script.onload = () => resolve(window.Matter);
      script.onerror = () => reject(new Error('Failed to load Matter.js physics engine'));
      document.head.appendChild(script);
    });
  }

  resetInactivityTimer() {
    if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
    this.inactivityTimer = setTimeout(() => {
      if (this.isActive) {
        this.reset((msg) => {
          if (window.terminalPrintOutput) window.terminalPrintOutput(msg);
        });
      }
    }, 30000);
  }

  updateUI() {
    const btn = document.getElementById('gravityToggle');
    const tooltip = document.getElementById('gravityTooltip');
    const iconPlanet = document.getElementById('gravityIconPlanet');
    const iconReset = document.getElementById('gravityIconReset');
    if (!btn) return;

    if (this.isActive) {
      btn.classList.add('gravity-on');
      btn.setAttribute('aria-label', 'Gravity: Active (Click to Restore)');
      if (iconPlanet) iconPlanet.style.display = 'none';
      if (iconReset) iconReset.style.display = 'block';
      if (tooltip) tooltip.textContent = 'GRAVITY: RESET';
    } else {
      btn.classList.remove('gravity-on');
      btn.setAttribute('aria-label', 'Gravity: Drop Viewport Elements');
      if (iconPlanet) iconPlanet.style.display = 'block';
      if (iconReset) iconReset.style.display = 'none';
      if (tooltip) tooltip.textContent = 'GRAVITY: DROP';
    }
  }

  findViewportElements() {
    const selectors = [
      '.hero-name-wrapper',
      '.hero-title-wrapper',
      '.hero-tagline-wrapper',
      '.hero-badge-wrapper',
      '.hero-cta-group .brutal-btn',
      '.hero-cta-group .mail-btn-container',
      '.hero-stats-panel .stat-item',
      '.about-lead',
      '.about-badges-title',
      '.about-badges .badge',
      '.tech-card',
      '.exp-heading-row',
      '.exp-badge-group .badge',
      '.exp-highlights-list li',
      '.project-card',
      '.timeline-card',
      '.contact-heading',
      '.contact-copy',
      '.contact-btn-container .contact-btn',
      '.contact-btn-container .mail-fallback-link',
      '.section-title',
      '.social-btn'
    ];

    const matched = Array.from(document.querySelectorAll(selectors.join(', ')));
    const qualified = [];
    const vpW = window.innerWidth;
    const vpH = window.innerHeight;

    for (const el of matched) {
      // Exclude terminal and persistent floating controls
      if (
        el.closest('#terminal') ||
        el.closest('.hero-terminal-window') ||
        el.closest('.terminal-card') ||
        el.closest('.floating-controls') ||
        el.closest('header') ||
        el.id === 'particleCanvas' ||
        el.id === 'dinoCanvas'
      ) {
        continue;
      }

      // Check current viewport boundaries
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < vpH && rect.bottom > 0 && rect.left < vpW && rect.right > 0;
      const hasSize = rect.width > 20 && rect.height > 10;
      const isRendered = el.offsetParent !== null || window.getComputedStyle(el).display !== 'none';

      if (isVisible && hasSize && isRendered) {
        // Prevent adding sub-elements if an ancestor block is already queued
        const isChildOfExisting = qualified.some(q => q.contains(el));
        if (!isChildOfExisting) {
          qualified.push(el);
        }
      }

      if (qualified.length >= 45) break; // Performance safeguard cap
    }

    return qualified;
  }

  async trigger(callback) {
    if (this.isActive) {
      if (callback) callback("[SYSTEM] Gravity mode is already active! Use 'restore' or 'gravity-reset' to reset.");
      return;
    }

    // Accessibility check: respects prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (callback) callback("[SYSTEM] Reduced motion preference detected. Gravity simulation skipped for accessibility.");
      return;
    }

    if (callback) callback("[SYSTEM] Initializing physics simulation engine...");

    try {
      await this.loadMatter();
    } catch (err) {
      if (callback) callback("[SYSTEM] Error loading physics engine. Please check internet connection.");
      return;
    }

    const elements = this.findViewportElements();
    if (elements.length === 0) {
      if (callback) callback("[SYSTEM] No qualifying visual blocks detected in current viewport.");
      return;
    }

    this.isActive = true;
    this.isResetting = false;

    // Create Matter.js Engine & World
    const { Engine, World, Bodies, Body } = window.Matter;
    this.engine = Engine.create({
      gravity: { x: 0, y: 1.05 }
    });

    const vpW = window.innerWidth;
    const vpH = window.innerHeight;

    // Static Boundary Enclosure
    const floor = Bodies.rectangle(vpW / 2, vpH + 40, vpW * 2, 80, { isStatic: true });
    const leftWall = Bodies.rectangle(-40, vpH / 2, 80, vpH * 2, { isStatic: true });
    const rightWall = Bodies.rectangle(vpW + 40, vpH / 2, 80, vpH * 2, { isStatic: true });
    const ceiling = Bodies.rectangle(vpW / 2, -200, vpW * 2, 80, { isStatic: true });
    World.add(this.engine.world, [floor, leftWall, rightWall, ceiling]);

    // Detach elements to fixed coordinates and create matching rigid bodies
    this.items = elements.map(el => {
      const rect = el.getBoundingClientRect();
      const origStyle = el.getAttribute('style') || '';
      const origClasses = el.className;

      el.style.position = 'fixed';
      el.style.top = '0px';
      el.style.left = '0px';
      el.style.width = `${rect.width}px`;
      el.style.height = `${rect.height}px`;
      el.style.margin = '0px';
      el.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
      el.style.zIndex = '950';
      el.classList.add('gravity-body');

      const body = Bodies.rectangle(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        rect.width,
        rect.height,
        {
          restitution: 0.35,
          friction: 0.15,
          frictionAir: 0.015,
          density: 0.0015
        }
      );

      // Random gentle spin for natural tumbling upon drop
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.04);
      World.add(this.engine.world, body);

      return {
        el,
        body,
        rect,
        origStyle,
        origClasses
      };
    });

    // Attach Pointer Drag listeners
    document.addEventListener('pointerdown', this.handlePointerDown, { passive: false });
    document.addEventListener('pointermove', this.handlePointerMove, { passive: false });
    document.addEventListener('pointerup', this.handlePointerUp, { passive: false });
    document.addEventListener('pointercancel', this.handlePointerUp, { passive: false });

    // Audio cue
    if (window.soundSystem) window.soundSystem.playReveal();

    // Simulation render loop
    const tick = () => {
      if (!this.isActive) return;

      Engine.update(this.engine, 1000 / 60);

      this.items.forEach(item => {
        const { el, body, rect } = item;
        const left = body.position.x - rect.width / 2;
        const top = body.position.y - rect.height / 2;
        el.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
      });

      this.animFrameId = requestAnimationFrame(tick);
    };

    this.animFrameId = requestAnimationFrame(tick);
    this.resetInactivityTimer();
    this.updateUI();

    if (callback) {
      callback(`[SYSTEM] Gravity anomaly triggered (${elements.length} elements detached). Click & drag/flick elements! Type 'restore' to reset.`);
    }
  }

  onPointerDown(e) {
    const target = e.target.closest('.gravity-body');
    if (!target) return;
    const item = this.items.find(i => i.el === target);
    if (!item) return;

    e.preventDefault();
    this.resetInactivityTimer();

    const body = item.body;
    this.activeDrag = {
      item,
      body,
      pointerId: e.pointerId,
      offsetX: e.clientX - body.position.x,
      offsetY: e.clientY - body.position.y,
      history: [{ x: e.clientX, y: e.clientY, time: performance.now() }]
    };

    target.classList.add('gravity-dragging');
    document.body.classList.add('gravity-mode-active');
    window.Matter.Body.setStatic(body, true);
  }

  onPointerMove(e) {
    if (!this.activeDrag || this.activeDrag.pointerId !== e.pointerId) return;
    e.preventDefault();
    this.resetInactivityTimer();

    const { body, offsetX, offsetY, history } = this.activeDrag;
    const now = performance.now();
    const targetX = e.clientX - offsetX;
    const targetY = e.clientY - offsetY;

    window.Matter.Body.setPosition(body, { x: targetX, y: targetY });

    history.push({ x: e.clientX, y: e.clientY, time: now });
    if (history.length > 5) history.shift();
  }

  onPointerUp(e) {
    if (!this.activeDrag || this.activeDrag.pointerId !== e.pointerId) return;
    e.preventDefault();
    this.resetInactivityTimer();

    const { item, body, history } = this.activeDrag;
    item.el.classList.remove('gravity-dragging');
    document.body.classList.remove('gravity-mode-active');

    window.Matter.Body.setStatic(body, false);

    // Compute throw momentum
    if (history.length >= 2) {
      const first = history[0];
      const last = history[history.length - 1];
      const dt = Math.max(16, last.time - first.time);
      const vx = ((last.x - first.x) / dt) * 16;
      const vy = ((last.y - first.y) / dt) * 16;

      const maxV = 28;
      const clampedVx = Math.max(-maxV, Math.min(maxV, vx));
      const clampedVy = Math.max(-maxV, Math.min(maxV, vy));

      window.Matter.Body.setVelocity(body, { x: clampedVx, y: clampedVy });
      window.Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.25);
    }

    this.activeDrag = null;
    if (window.soundSystem) window.soundSystem.playClick();
  }

  removeDragListeners() {
    document.removeEventListener('pointerdown', this.handlePointerDown);
    document.removeEventListener('pointermove', this.handlePointerMove);
    document.removeEventListener('pointerup', this.handlePointerUp);
    document.removeEventListener('pointercancel', this.handlePointerUp);
  }

  reset(callback) {
    if (!this.isActive) {
      if (callback) callback("[SYSTEM] Normal layout is already stable.");
      return;
    }

    this.isActive = false;
    this.isResetting = true;

    if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    this.removeDragListeners();

    if (callback) callback("[SYSTEM] Anti-gravity field engaged. Restoring normal layout...");

    const itemsToRestore = [...this.items];
    this.items = [];

    // Smoothly animate elements back to their initial layout bounding boxes
    itemsToRestore.forEach(item => {
      const el = item.el;
      el.style.transition = 'transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1)';
      el.style.transform = `translate3d(${item.rect.left}px, ${item.rect.top}px, 0) rotate(0rad)`;
    });

    setTimeout(() => {
      itemsToRestore.forEach(item => {
        const el = item.el;
        el.classList.remove('gravity-body', 'gravity-dragging');
        if (item.origStyle) {
          el.setAttribute('style', item.origStyle);
        } else {
          el.removeAttribute('style');
        }
        el.className = item.origClasses;
      });

      if (this.engine && window.Matter) {
        window.Matter.World.clear(this.engine.world, false);
        window.Matter.Engine.clear(this.engine);
        this.engine = null;
      }
      document.body.classList.remove('gravity-mode-active');
      this.isResetting = false;
      this.updateUI();
      if (window.soundSystem) window.soundSystem.playReveal();
    }, 480);
  }
}

const gravitySystem = new GravitySystem();

// ==========================================================================
// Mobile Navigation Drawer Toggle
// ==========================================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menuToggle.textContent = navLinks.classList.contains('active') ? 'CLOSE' : 'MENU';
});

// Close mobile menu when nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.textContent = 'MENU';
  });
});

// ==========================================================================
// Card Interactive Wiggle Effects (on mousedown/mouseup/mouseleave)
// ==========================================================================
const brutalCards = document.querySelectorAll('.brutal-card, .timeline-card, .project-card, .experience-card');
brutalCards.forEach(card => {
  card.addEventListener('mousedown', () => {
    card.style.transform = 'translate(4px, 4px)';
    card.style.boxShadow = '4px 4px 0px var(--color-black)';
  });
  card.addEventListener('mouseup', () => {
    card.style.transform = '';
    card.style.boxShadow = '';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.boxShadow = '';
  });
});

// ==========================================================================
// Pixel Art Dino Runner Game & Scroll Intersection Observer
// ==========================================================================
function initDinoGame() {
  const logo = document.getElementById('logoLink');
  const canvas = document.getElementById('dinoCanvas');
  if (!logo || !canvas) return;
  const ctx = canvas.getContext('2d');

  // Store natural logo dimensions on load (to prevent layout shift when NOT showing dino)
  const naturalWidth = logo.offsetWidth;
  if (!logo.classList.contains('show-dino')) {
    logo.style.width = `${naturalWidth}px`;
  }

  // Resize canvas to match container's physical layout size
  function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Dino running grids (10x10)
  // 0: transparent, 1: black, 2: hot pink (eye details), 3: yellow details
  const frame1 = [
    [0,0,0,1,1,1,1,0,0,0],
    [0,0,1,1,1,1,1,1,0,0],
    [0,0,1,1,2,1,1,1,0,0],
    [0,0,1,1,1,1,1,0,0,0],
    [0,1,1,1,1,1,0,0,0,0],
    [1,1,1,1,1,1,1,0,0,0],
    [1,1,1,1,1,1,1,0,0,0],
    [0,1,1,1,1,1,0,0,0,0],
    [0,0,1,1,1,0,0,0,0,0],
    [0,0,1,0,1,0,0,0,0,0]
  ];

  const frame2 = [
    [0,0,0,1,1,1,1,0,0,0],
    [0,0,1,1,1,1,1,1,0,0],
    [0,0,1,1,2,1,1,1,0,0],
    [0,0,1,1,1,1,1,0,0,0],
    [0,1,1,1,1,1,0,0,0,0],
    [1,1,1,1,1,1,1,0,0,0],
    [1,1,1,1,1,1,1,0,0,0],
    [0,1,1,1,1,1,0,0,0,0],
    [0,0,1,1,1,0,0,0,0,0],
    [0,0,0,1,0,1,0,0,0,0]
  ];

  const frameCrashed = [
    [0,0,0,1,1,1,1,0,0,0],
    [0,0,1,1,1,1,1,1,0,0],
    [0,0,1,1,0,1,1,1,0,0],
    [0,0,1,1,1,1,1,0,0,0],
    [0,1,1,1,1,1,0,0,0,0],
    [1,1,1,1,1,1,1,0,0,0],
    [1,1,1,1,1,1,1,0,0,0],
    [0,1,1,1,1,1,0,0,0,0],
    [0,0,1,1,1,0,0,0,0,0],
    [0,0,1,1,0,1,1,0,0,0]
  ];

  const frames = [frame1, frame2];
  let currentFrameIdx = 0;
  let lastFrameTime = 0;
  const frameDuration = 150; // 150ms per running frame

  // Game engine variables
  let gameActive = false;
  let isPaused = false;
  let gameOver = false;
  let score = 0;
  let highScore = 0;
  let gameSpeed = 3.0;
  let obstacles = [];
  let dinoY = 0;
  let dinoVelocity = 0;
  let isJumping = false;

  const JUMP_FORCE = 1.0;
  const GRAVITY = 0.055;

  // Scrolling background coordinates
  let bgX = 0;
  const flowers = [];
  for (let i = 0; i < 20; i++) {
    flowers.push({
      xOffset: i * 150,
      color: i % 2 === 0 ? '#FF3EA5' : '#3E7BFA'
    });
  }

  function isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ||
           (!document.documentElement.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function drawFlower(ctx, x, y, size, color) {
    ctx.fillStyle = '#FFEB3B';
    ctx.fillRect(x + size, y + size, size, size);
    ctx.fillStyle = color;
    ctx.fillRect(x + size, y, size, size);
    ctx.fillRect(x, y + size, size, size);
    ctx.fillRect(x + size * 2, y + size, size, size);
    ctx.fillRect(x + size, y + size * 2, size, size);
  }

  // Draw flowers, paths, scenery
  function drawScenery(ctx, pixelSize) {
    const isDark = isDarkTheme();
    flowers.forEach(flower => {
      let flowerX = (flower.xOffset + bgX) % (150 * flowers.length);
      if (flowerX < 0) flowerX += (150 * flowers.length);

      if (flowerX < canvas.width + 20) {
        drawFlower(ctx, flowerX, 9 * pixelSize, pixelSize, flower.color);
        ctx.fillStyle = isDark ? '#3E7BFA' : '#000000';
        ctx.fillRect(flowerX - 10, 10 * pixelSize, pixelSize, pixelSize * 2);
      }
    });
  }

  function drawDino(ctx, x, y, grid, pixelSize, isIdle = false) {
    const isDark = isDarkTheme();
    const dinoBodyColor = (!isIdle && isDark) ? '#FFFFFF' : '#000000';
    const dinoEyeColor = '#FF3EA5'; // Hot pink eye details
    const showOutline = isDark && !isIdle;

    // In dark mode, draw a bold protective silhouette outline behind the dino
    if (showOutline) {
      ctx.fillStyle = '#000000';
      const o = Math.max(1.5, pixelSize * 0.16);
      for (let r = 0; r < 10; r++) {
        for (let c = 0; c < 10; c++) {
          if (grid[r][c] === 0) continue;
          ctx.fillRect(
            x + c * pixelSize - o,
            y - (10 - r) * pixelSize - o,
            pixelSize + o * 2,
            pixelSize + o * 2
          );
        }
      }
    }

    // Draw main dino pixel grid
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        const val = grid[r][c];
        if (val === 0) continue;

        if (val === 1) ctx.fillStyle = dinoBodyColor;
        else if (val === 2) ctx.fillStyle = dinoEyeColor;
        
        const px = x + c * pixelSize;
        const py = y - (10 - r) * pixelSize;
        ctx.fillRect(px, py, pixelSize, pixelSize);

        if (showOutline) {
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
          ctx.lineWidth = 0.5;
          ctx.strokeRect(px, py, pixelSize, pixelSize);
        }
      }
    }
  }

  function updateObstacles(pixelSize) {
    const logicalWidth = canvas.width / pixelSize;
    const minObstacleDistance = 100;

    obstacles.forEach(obs => {
      obs.x -= gameSpeed / pixelSize;
    });

    obstacles = obstacles.filter(obs => obs.x + obs.width > -10);

    let lastObstacle = obstacles[obstacles.length - 1];
    if (!lastObstacle || (logicalWidth - lastObstacle.x > minObstacleDistance)) {
      if (Math.random() < 0.015) {
        obstacles.push({
          x: logicalWidth,
          width: 3 + Math.floor(Math.random() * 2), // 3 to 4 logical px wide
          height: 4 + Math.floor(Math.random() * 3), // 4 to 6 logical px tall
          color: Math.random() < 0.5 ? '#FF3EA5' : '#3E7BFA'
        });
      }
    }

    // Dino hitbox logic
    const dinoBox = {
      left: 8 + 1,
      right: 8 + 9 - 1,
      bottom: 13 - dinoY,
      top: 13 - 10 - dinoY + 1
    };

    obstacles.forEach(obs => {
      const obsBox = {
        left: obs.x,
        right: obs.x + obs.width,
        bottom: 13,
        top: 13 - obs.height
      };

      if (dinoBox.right > obsBox.left &&
          dinoBox.left < obsBox.right &&
          dinoBox.bottom > obsBox.top &&
          dinoBox.top < obsBox.bottom) {
        if (!gameOver) {
          soundSystem.playGameOver();
        }
        gameOver = true;
      }
    });
  }

  function drawObstacles(ctx, pixelSize) {
    const isDark = isDarkTheme();
    obstacles.forEach(obs => {
      const x = obs.x * pixelSize;
      const y = 13 * pixelSize;
      const w = obs.width * pixelSize;
      const h = obs.height * pixelSize;

      ctx.fillStyle = obs.color;
      // Neon Acid Yellow outline in dark mode, pure black in light mode
      ctx.strokeStyle = isDark ? '#FFEB3B' : '#000000';
      ctx.lineWidth = isDark ? 2.5 : 2;
      ctx.fillRect(x, y - h, w, h);
      ctx.strokeRect(x, y - h, w, h);
    });
  }

  function drawScoreBoard(ctx) {
    const isDark = isDarkTheme();
    const isNarrow = canvas.width < 500;
    
    ctx.textAlign = 'right';
    
    if (isNarrow) {
      ctx.font = '900 10px "Space Grotesk", sans-serif';
      const scoreText = `S:${String(Math.floor(score)).padStart(4, '0')} H:${String(highScore).padStart(4, '0')}`;
      
      // Shadow offset
      ctx.fillStyle = isDark ? '#000000' : '#FFFFFF';
      ctx.fillText(scoreText, canvas.width - 9, 17);
      
      // Foreground text
      ctx.fillStyle = isDark ? '#FFEB3B' : '#000000';
      ctx.fillText(scoreText, canvas.width - 10, 16);
    } else {
      // Desktop: Neubrutalist outline box with theme-compatible background
      ctx.fillStyle = isDark ? 'rgba(12, 14, 20, 0.85)' : 'rgba(255, 255, 255, 0.85)';
      ctx.strokeStyle = isDark ? '#C6FF00' : '#000000';
      ctx.lineWidth = 2;
      ctx.fillRect(canvas.width - 190, 8, 180, 24);
      ctx.strokeRect(canvas.width - 190, 8, 180, 24);
      
      ctx.fillStyle = isDark ? '#FFFFFF' : '#000000';
      ctx.font = '900 12px "Space Grotesk", sans-serif';
      ctx.fillText(`SCORE: ${String(Math.floor(score)).padStart(5, '0')}  HI: ${String(highScore).padStart(5, '0')}`, canvas.width - 20, 24);
    }
  }

  function drawOverlay(ctx, text) {
    const isDark = isDarkTheme();
    ctx.fillStyle = '#FF3EA5';
    ctx.strokeStyle = isDark ? '#FFFFFF' : '#000000';
    ctx.lineWidth = 3;
    
    const w = Math.min(320, canvas.width - 20);
    const h = 36;
    const x = (canvas.width - w) / 2;
    const y = (canvas.height - h) / 2;
    
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
    
    ctx.fillStyle = '#FFFFFF';
    const fontSize = canvas.width < 320 ? 9 : 11;
    ctx.font = `900 ${fontSize}px "Space Grotesk", sans-serif`;
    ctx.textAlign = 'center';
    
    let displayText = text;
    if (canvas.width < 280) {
      if (text.includes('GAME OVER')) displayText = 'GAME OVER! TAP TO RESTART';
      else if (text.includes('PAUSED')) displayText = 'PAUSED - SCROLL UP';
    }
    
    ctx.fillText(displayText, canvas.width / 2, y + 22);
  }

  function animate(timestamp) {
    if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
      resizeCanvas();
    }

    if (!lastFrameTime) lastFrameTime = timestamp;
    const elapsed = timestamp - lastFrameTime;

    if (elapsed > frameDuration) {
      if (gameActive && !gameOver && !isPaused) {
        currentFrameIdx = (currentFrameIdx + 1) % 2;
      } else if (!gameActive) {
        currentFrameIdx = (currentFrameIdx + 1) % 2;
      }
      lastFrameTime = timestamp;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const pixelSize = canvas.height / 16;
    const isDark = isDarkTheme();

    // Draw Ground/Soil Track with dynamic theme contrast
    ctx.fillStyle = '#C6FF00';
    ctx.fillRect(0, 11 * pixelSize, canvas.width, 3 * pixelSize);
    ctx.fillStyle = isDark ? '#0c0e14' : '#000000';
    ctx.fillRect(0, 14 * pixelSize, canvas.width, pixelSize);
    ctx.fillStyle = isDark ? '#FFEB3B' : '#000000';
    ctx.fillRect(0, 11 * pixelSize, canvas.width, 2);

    if (!gameActive) {
      bgX = (bgX - 1.0) % 3000;
      drawScenery(ctx, pixelSize);
      // Center dino in 72px box (isIdle = true: black on lime badge)
      const dinoCenterIdx = (canvas.width / pixelSize) / 2 - 5;
      drawDino(ctx, dinoCenterIdx * pixelSize, 13 * pixelSize, frames[currentFrameIdx], pixelSize, true);
    } else {
      if (!gameOver && !isPaused) {
        score += 0.15;
        if (score > highScore) {
          highScore = Math.floor(score);
        }
        gameSpeed += 0.001;
        bgX = (bgX - gameSpeed) % 3000;

        if (isJumping) {
          dinoY += dinoVelocity;
          dinoVelocity -= GRAVITY;
          if (dinoY <= 0) {
            dinoY = 0;
            isJumping = false;
            dinoVelocity = 0;
          }
        }
        updateObstacles(pixelSize);
      }

      drawScenery(ctx, pixelSize);
      drawObstacles(ctx, pixelSize);
      
      const currentDinoGrid = gameOver ? frameCrashed : frames[currentFrameIdx];
      drawDino(ctx, 8 * pixelSize, (13 - dinoY) * pixelSize, currentDinoGrid, pixelSize, false);
      drawScoreBoard(ctx);

      if (isPaused) {
        drawOverlay(ctx, 'GAME PAUSED - SCROLL UP TO RESUME');
      } else if (gameOver) {
        drawOverlay(ctx, 'GAME OVER! SPACE TO RESTART · ESC TO EXIT');
      }
    }

    requestAnimationFrame(animate);
  }

  // Reduced motion fallback
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    const pixelSize = canvas.height / 16;
    const isDark = isDarkTheme();
    ctx.fillStyle = '#C6FF00';
    ctx.fillRect(0, 11 * pixelSize, canvas.width, 3 * pixelSize);
    ctx.fillStyle = isDark ? '#0c0e14' : '#000000';
    ctx.fillRect(0, 14 * pixelSize, canvas.width, pixelSize);
    ctx.fillStyle = isDark ? '#FFEB3B' : '#000000';
    ctx.fillRect(0, 11 * pixelSize, canvas.width, 2);
    drawScenery(ctx, pixelSize);
    drawDino(ctx, 7 * pixelSize, 13 * pixelSize, frame1, pixelSize, true);
    return;
  }

  requestAnimationFrame(animate);

  function startGame() {
    gameActive = true;
    isPaused = false;
    gameOver = false;
    score = 0;
    gameSpeed = 3.0;
    obstacles = [];
    dinoY = 0;
    dinoVelocity = 0;
    isJumping = false;
    logo.classList.add('game-active');
    setTimeout(resizeCanvas, 50);
  }

  function exitGame() {
    gameActive = false;
    isPaused = false;
    gameOver = false;
    logo.classList.remove('game-active');
    logo.style.width = `${naturalWidth}px`;
  }

  function triggerJump() {
    if (!isJumping && !isPaused && !gameOver) {
      isJumping = true;
      dinoVelocity = JUMP_FORCE;
      soundSystem.playJump();
    }
  }

  // Handle user inputs (Jump, Start, Restart)
  window.addEventListener('keydown', (e) => {
    // Do not intercept keystrokes if the user is typing inside an input or textarea
    if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
      return;
    }
    if (logo.classList.contains('show-dino')) {
      if (e.code === 'Space') {
        e.preventDefault();
        if (!gameActive) {
          startGame();
        } else if (gameOver) {
          startGame();
        } else {
          triggerJump();
        }
      }
      if (e.key === 'Escape' && gameActive) {
        exitGame();
      }
    }
  });

  // Mobile Tap or Click in Game area
  logo.addEventListener('click', (e) => {
    if (logo.classList.contains('show-dino')) {
      if (window.scrollY > 50) {
        return; // let default scroll link function
      }
      e.preventDefault();
      if (!gameActive) {
        startGame();
      } else if (gameOver) {
        startGame();
      } else {
        triggerJump();
      }
    }
  });

  // Close game if click occurs outside the logo
  document.addEventListener('click', (e) => {
    if (gameActive && !logo.contains(e.target)) {
      exitGame();
    }
  });

  // Intersection Observer logic for Scroll Swapping and Pausing
  const heroSection = document.getElementById('hero');
  const header = document.querySelector('header');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        logo.classList.add('show-dino');
        if (gameActive && isPaused) {
          isPaused = false;
        }
        if (gameActive) {
          logo.classList.add('game-active');
          setTimeout(resizeCanvas, 50);
        } else {
          logo.style.width = '';
        }
      } else {
        logo.classList.remove('show-dino');
        logo.classList.remove('game-active');
        if (gameActive) {
          isPaused = true;
        }
      }
    });
  }, {
    rootMargin: `-${header.offsetHeight}px 0px 0px 0px`,
    threshold: 0
  });

  observer.observe(heroSection);
}

// ==========================================================================
// Cursor-Reactive Particle Background
// ==========================================================================
function initHeroParticles() {
  const canvas = document.getElementById('particleCanvas');
  const heroSection = document.getElementById('hero');
  if (!canvas || !heroSection) return;
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  let isHeroVisible = false;
  let mouse = { x: null, y: null };
  const maxParticles = 80;
  const connectionDistance = 95;
  const mouseRadius = 130;
  
  // Resize canvas to fill the full hero section
  function resizeCanvas() {
    canvas.width = heroSection.clientWidth;
    canvas.height = heroSection.clientHeight;
    initParticles();
  }
  
  function initParticles() {
    particles = [];
    const count = Math.min(maxParticles, Math.floor((canvas.width * canvas.height) / 12000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1.8 // Larger particles for visibility
      });
    }
  }

  // Track mouse coordinates over the full hero area
  heroSection.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  heroSection.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function drawStatic() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 62, 165, 0.35)'; // Higher opacity Hot Pink
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function animate() {
    if (!isHeroVisible) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      
      // Update position
      p1.x += p1.vx;
      p1.y += p1.vy;
      
      // Bounce boundaries
      if (p1.x < 0 || p1.x > canvas.width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > canvas.height) p1.vy *= -1;
      
      // Mouse repulsion physics
      if (mouse.x !== null && mouse.y !== null) {
        const dx = p1.x - mouse.x;
        const dy = p1.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouseRadius) {
          const force = (mouseRadius - dist) / mouseRadius;
          const angle = Math.atan2(dy, dx);
          p1.x += Math.cos(angle) * force * 1.5;
          p1.y += Math.sin(angle) * force * 1.5;
        }
      }

      // Draw particle nodes with higher visibility
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 62, 165, 0.45)' : 'rgba(62, 123, 250, 0.45)';
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
      ctx.fill();

      // Lines between close nodes within mouse cursor aura
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        
        if (dist < connectionDistance) {
          let opacity = (connectionDistance - dist) / connectionDistance * 0.22;
          
          if (mouse.x !== null && mouse.y !== null) {
            const mDist1 = Math.hypot(p1.x - mouse.x, p1.y - mouse.y);
            const mDist2 = Math.hypot(p2.x - mouse.x, p2.y - mouse.y);
            
            if (mDist1 < mouseRadius || mDist2 < mouseRadius) {
              ctx.strokeStyle = `rgba(0, 0, 0, ${opacity})`;
              ctx.lineWidth = 0.9;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }
    }
    
    if (isHeroVisible && !prefersReducedMotion) {
      requestAnimationFrame(animate);
    }
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isHeroVisible = entry.isIntersecting;
      if (isHeroVisible) {
        if (prefersReducedMotion) {
          drawStatic();
        } else {
          animate();
        }
      }
    });
  }, { threshold: 0.05 });
  
  observer.observe(heroSection);
}

// ==========================================================================
// Interactive Mini Terminal
// ==========================================================================
function initHeroTerminal() {
  const contentDiv = document.getElementById('terminalContent');
  const promptLine = document.getElementById('terminalPromptLine');
  const terminalInput = document.getElementById('terminalInput');
  const terminalCard = document.getElementById('heroTerminal');
  const bodyElement = document.querySelector('.terminal-body');

  if (!contentDiv || !promptLine || !terminalInput || !terminalCard || !bodyElement) return;

  const commandHistory = [];
  let historyIndex = -1;

  const introSequence = [
    { text: "whoami", isCommand: true, delayAfter: 250 },
    { text: "Debojeet — CSE Student & AI Full Stack Developer", isCommand: false, delayAfter: 350 },
    { text: "", isCommand: false, delayAfter: 150 },
    { text: "./intro.sh", isCommand: true, delayAfter: 250 },
    { text: "type 'help' for commands", isCommand: false, delayAfter: 200 },
    { text: "Try out the console -->", isCommand: false, delayAfter: 450 },
    { text: "", isCommand: false, delayAfter: 150 }
  ];

  async function typeText(text, target, isCommand) {
    if (isCommand) {
      const lineDiv = document.createElement('div');
      const promptSpan = document.createElement('span');
      promptSpan.className = 'prompt-user';
      promptSpan.textContent = 'guest@debojeet:~$ ';
      lineDiv.appendChild(promptSpan);
      const textSpan = document.createElement('span');
      lineDiv.appendChild(textSpan);
      target.appendChild(lineDiv);

      for (let i = 0; i < text.length; i++) {
        textSpan.textContent += text[i];
        bodyElement.scrollTop = bodyElement.scrollHeight;
        soundSystem.playType();
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    } else {
      const outputDiv = document.createElement('div');
      outputDiv.className = 'terminal-output-text';
      outputDiv.style.marginTop = '2px';
      outputDiv.style.marginBottom = '6px';
      target.appendChild(outputDiv);

      for (let i = 0; i < text.length; i++) {
        outputDiv.textContent += text[i];
        bodyElement.scrollTop = bodyElement.scrollHeight;
        if (i % 2 === 0) soundSystem.playType();
        await new Promise(resolve => setTimeout(resolve, 15));
      }
    }
    bodyElement.scrollTop = bodyElement.scrollHeight;
  }

  async function runIntro() {
    for (let step of introSequence) {
      if (step.text === "") {
        targetLineBreak(contentDiv);
      } else {
        await typeText(step.text, contentDiv, step.isCommand);
      }
      await new Promise(resolve => setTimeout(resolve, step.delayAfter));
    }
    
    // Complete welcome load, reveal command prompt line, and focus input
    promptLine.style.display = 'flex';
    terminalInput.focus();
    bodyElement.scrollTop = bodyElement.scrollHeight;
  }

  function targetLineBreak(target) {
    const div = document.createElement('div');
    div.appendChild(document.createElement('br'));
    target.appendChild(div);
    bodyElement.scrollTop = bodyElement.scrollHeight;
  }

  function printOutput(text) {
    const div = document.createElement('div');
    div.className = 'terminal-output-text';
    div.style.whiteSpace = 'pre-wrap';
    div.style.marginTop = '4px';
    div.style.marginBottom = '8px';
    div.textContent = text;
    contentDiv.appendChild(div);
    bodyElement.scrollTop = bodyElement.scrollHeight;
  }
  window.terminalPrintOutput = printOutput;

  function executeCommand(cmd) {
    const trimmed = cmd.toLowerCase().trim();
    if (trimmed === 'help') {
      printOutput(`Available commands:
  about        - Brief profile summary
  experience   - Internship details & impact
  skills       - Detailed tech stack list
  projects     - Names & links of my built projects
  contact      - Active handles and email details
  theme        - Toggle dark/light theme (or 'theme dark', 'theme light')
  gravity      - Easter egg: Viewport physics drop & drag (alias: 'drop')
  restore      - Reset layout back to normal (alias: 'gravity-reset', 'undo')
  clear        - Clear terminal log
  sudo hire-me - Command to hire Debojeet`);
    } else if (trimmed === 'gravity' || trimmed === 'drop') {
      gravitySystem.trigger((msg) => printOutput(msg));
    } else if (trimmed === 'gravity-reset' || trimmed === 'restore' || trimmed === 'undo') {
      gravitySystem.reset((msg) => printOutput(msg));
    } else if (trimmed === 'theme' || trimmed === 'darkmode' || trimmed === 'lightmode' || trimmed.startsWith('theme ')) {
      if (trimmed === 'darkmode' || trimmed === 'theme dark') {
        themeSystem.applyTheme('dark', true);
        printOutput("[SYSTEM] Dark mode activated.");
      } else if (trimmed === 'lightmode' || trimmed === 'theme light') {
        themeSystem.applyTheme('light', true);
        printOutput("[SYSTEM] Light mode activated.");
      } else {
        const next = themeSystem.toggle();
        printOutput(`[SYSTEM] Theme switched to ${next.toUpperCase()} mode.`);
      }
    } else if (trimmed === 'about') {
      printOutput(`Debojeet
Computer Science student at ITER Bhubaneswar.
Aspiring AI Full Stack Developer.
Strong foundation in OOP, Java, SQL, and Full Stack web applications.
Seeking internships and development opportunities.`);
    } else if (trimmed === 'experience' || trimmed === 'exp') {
      printOutput(`[Internship] AI Web Development Intern @ InAmigos Foundation
Duration: Aug 2026 – Aug 2026
Stack:    HTML5, CSS3, JavaScript, Tailwind CSS, AI APIs
Highlights:
  • Revamped 8+ UI sections & CTA flows (30% higher CTA engagement)
  • Built 15+ reusable components (~20% faster page interactions)
  • Integrated AI/API-driven features (10,000+ user reach/impressions)`);
    } else if (trimmed === 'skills') {
      printOutput(`Languages:   Java, JavaScript, SQL, HTML5, CSS3
Frameworks:  React.js, Node.js, Express.js
Database:    MySQL
Tools:       Git, GitHub, VS Code`);
    } else if (trimmed === 'projects') {
      printOutput(`[1] KULT ELITE PERFORMANCE - Premium Cinematic Gym UI
    Site: https://notdeboatall.github.io/gym-demo/
[2] Krishi-AI Assistant    - Hugging Face AI Agriculture App
    Site: https://krishi-ai-mocha.vercel.app/
[3] Learnify AI Tutor      - SIH S28 Adaptive AI Tutoring Platform
    Repo: https://github.com/notDeboatall/S28-AI-Tutor-SIH`);
    } else if (trimmed === 'contact') {
      printOutput(`Email:    contact.debojeet@gmail.com
GitHub:   https://github.com/notDeboatall
LinkedIn: https://linkedin.com/in/debojeet2006
LeetCode: https://leetcode.com/u/notDeboatall`);
    } else if (trimmed === 'clear') {
      contentDiv.innerHTML = '';
    } else if (trimmed === 'sudo hire-me') {
      printOutput("Permission granted. Redirecting to contact...");
      setTimeout(() => {
        const contactSec = document.getElementById('contact');
        if (contactSec) {
          contactSec.scrollIntoView({ behavior: 'smooth' });
          const contactBtn = contactSec.querySelector('.contact-btn');
          if (contactBtn) contactBtn.focus();
        }
      }, 1000);
    } else {
      printOutput(`command not found: ${cmd}. Type 'help' for available commands.`);
    }
  }

  // Event Listeners
  terminalCard.addEventListener('click', () => {
    if (promptLine.style.display === 'flex') {
      terminalInput.focus();
    }
  });

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      soundSystem.playClick();
      const val = terminalInput.value;
      
      // Print command line
      const line = document.createElement('div');
      const promptSpan = document.createElement('span');
      promptSpan.className = 'prompt-user';
      promptSpan.textContent = 'guest@debojeet:~$ ';
      line.appendChild(promptSpan);
      const cmdText = document.createElement('span');
      cmdText.textContent = val;
      line.appendChild(cmdText);
      contentDiv.appendChild(line);

      if (val.trim()) {
        commandHistory.push(val);
        historyIndex = commandHistory.length;
        executeCommand(val);
      } else {
        targetLineBreak(contentDiv);
      }

      terminalInput.value = '';
      bodyElement.scrollTop = bodyElement.scrollHeight;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0 && historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    }
  });

  runIntro();
}

// ==========================================================================
// Looping Status Pill
// ==========================================================================
function initHeroStatusPill() {
  const pill = document.getElementById('heroStatusPill');
  if (!pill) return;

  const statuses = [
    "🟢 Open for internships",
    "📍 Bhubaneswar, India",
    "⚡ Currently learning: NEXTJS_AND_FASTAPI"
  ];
  let index = 0;

  setInterval(() => {
    pill.style.opacity = '0';
    pill.style.transform = 'translateY(4px)';
    
    setTimeout(() => {
      index = (index + 1) % statuses.length;
      pill.textContent = statuses[index];
      pill.style.opacity = '1';
      pill.style.transform = 'translateY(0)';
    }, 250);
  }, 3500);
}

// ==========================================================================
// Cursor-Reactive Snappy Dodge (Badges only)
// ==========================================================================
function initHeroBadgeDodge() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  if (prefersReducedMotion || isTouchDevice) return;

  const badges = document.querySelectorAll('.hero-dodge-badge');
  const triggerDistance = 60;
  const dodgeForce = 8;

  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    badges.forEach(badge => {
      const rect = badge.getBoundingClientRect();
      const badgeX = rect.left + rect.width / 2;
      const badgeY = rect.top + rect.height / 2;

      const dx = badgeX - mouseX;
      const dy = badgeY - mouseY;
      const distance = Math.hypot(dx, dy);

      if (distance < triggerDistance) {
        const angle = Math.atan2(dy, dx);
        const dodgeX = Math.cos(angle) * dodgeForce;
        const dodgeY = Math.sin(angle) * dodgeForce;
        badge.style.transform = `translate(${dodgeX}px, ${dodgeY}px)`;
      } else {
        badge.style.transform = 'translate(0px, 0px)';
      }
    });
  });
}

// ==========================================================================
// Interactive Audio Event Handlers (Hover, Focus, Click, Section Reveal)
// ==========================================================================
function initInteractiveSounds(soundSystem) {
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      themeSystem.toggle();
      soundSystem.playClick();
    });
    themeToggle.addEventListener('mouseenter', () => soundSystem.playHover());
  }

  const soundToggle = document.getElementById('soundToggle');
  if (soundToggle) {
    soundToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      soundSystem.toggle();
    });
    soundToggle.addEventListener('mouseenter', () => soundSystem.playHover());
  }

  const gravityToggle = document.getElementById('gravityToggle');
  if (gravityToggle) {
    gravityToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (gravitySystem.isActive) {
        gravitySystem.reset((msg) => {
          if (window.terminalPrintOutput) window.terminalPrintOutput(msg);
        });
      } else {
        gravitySystem.trigger((msg) => {
          if (window.terminalPrintOutput) window.terminalPrintOutput(msg);
        });
      }
      soundSystem.playClick();
    });
    gravityToggle.addEventListener('mouseenter', () => soundSystem.playHover());
  }

  // Interactive selectors
  const interactiveSelectors = [
    'a',
    'button',
    '.brutal-btn',
    '.social-btn',
    '.nav-link',
    '.menu-toggle',
    '.tech-card',
    '.project-card',
    '.experience-card',
    '.timeline-card',
    '.stat-item',
    '.floating-btn'
  ].join(', ');

  // Mouse hover listener (debounced inside soundSystem)
  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest(interactiveSelectors);
    if (target) {
      soundSystem.playHover();
    }
  });

  // Keyboard navigation focus listener
  document.addEventListener('focusin', (e) => {
    const target = e.target.closest(interactiveSelectors);
    if (target && !soundSystem.isTouch) {
      soundSystem.playHover();
    }
  });

  // Click & tap listener
  document.addEventListener('click', (e) => {
    const target = e.target.closest(interactiveSelectors);
    if (target && target !== soundToggle) {
      soundSystem.playClick();
    }
  });
}

function initSectionRevealSounds(soundSystem) {
  const sections = document.querySelectorAll('section[id]:not(#hero)');
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        if (!soundSystem.revealedSections.has(id)) {
          soundSystem.revealedSections.add(id);
          soundSystem.playReveal();
        }
      }
    });
  }, {
    threshold: 0.2
  });

  sections.forEach(sec => observer.observe(sec));
}

// ==========================================================================
// Initialization Orchestration
// ==========================================================================
function initApp() {
  themeSystem.updateUI();
  soundSystem.updateUI();
  gravitySystem.updateUI();
  initDinoGame();
  initHeroParticles();
  initHeroTerminal();
  initHeroStatusPill();
  initHeroBadgeDodge();
  initInteractiveSounds(soundSystem);
  initSectionRevealSounds(soundSystem);

  // Auto-populate 404 requested path if on error page
  const currentPathEl = document.getElementById('currentPath');
  if (currentPathEl && window.location.pathname && window.location.pathname !== '/') {
    currentPathEl.textContent = window.location.pathname;
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
