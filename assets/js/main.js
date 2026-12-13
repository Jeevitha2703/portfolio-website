/* ================================================================
   JEEVITHA N — Portfolio Scripts
   Vanilla JS · No Dependencies
   ================================================================ */

(function () {
  'use strict';

  // ----------------------------------------------------------------
  // 1. Theme Toggle (Dark / Light)
  // ----------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Restore saved theme or default to dark
  const savedTheme = localStorage.getItem('jeevitha-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  function toggleTheme() {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('jeevitha-theme', next);
  }

  themeToggle.addEventListener('click', toggleTheme);

  // Mobile Theme Toggle (in auto-scroll bar)
  const mobileThemeToggle = document.getElementById('mobileThemeToggle');
  if (mobileThemeToggle) {
    mobileThemeToggle.addEventListener('click', toggleTheme);
  }

  // ----------------------------------------------------------------
  // 1b. Aesthetics Toggle (Minimal / Advanced)
  // ----------------------------------------------------------------
  const aestheticsToggle = document.getElementById('aestheticsToggle');
  const iconAdvanced = document.querySelector('.icon-advanced');
  const iconMinimal = document.querySelector('.icon-minimal');
  const mobIconAdvanced = document.querySelector('.mob-icon-advanced');
  const mobIconMinimal = document.querySelector('.mob-icon-minimal');
  
  // Dynamic Three.js CDN loader
  let threeInitializing = false;
  function ensureThreeJs(callback) {
    if (window.THREE) {
      if (callback) callback();
      return;
    }
    if (threeInitializing) return;
    threeInitializing = true;
    
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => {
      threeInitializing = false;
      if (typeof window.initThreeEngine === 'function') {
        window.initThreeEngine();
      }
      if (callback) callback();
    };
    script.onerror = () => {
      threeInitializing = false;
      console.error('Failed to load Three.js from CDN.');
    };
    document.head.appendChild(script);
  }

  function startThreeEngine() {
    ensureThreeJs(() => {
      if (typeof window.initThreeEngine === 'function') {
        window.initThreeEngine();
      }
    });
  }

  // Restore saved animation preference — default is ANIMATION ON
  const savedAesthetics = localStorage.getItem('jeevitha-animations');
  const startMinimal = savedAesthetics === 'minimal';

  // Tooltip element logic
  const animationTooltip = document.getElementById('animationTooltip');
  const tooltipText = document.getElementById('tooltipText');

  function updateTooltipState(isMinimal) {
    if (tooltipText) {
      tooltipText.textContent = isMinimal ? 'Click to turn on animation' : 'Click to turn off animation';
    }
  }

  if (startMinimal) {
    document.body.classList.add('minimal-mode');
  } else {
    document.body.classList.remove('minimal-mode');
    startThreeEngine(); // Lazy-load Three.js on load if animation is active
  }

  updateTooltipState(startMinimal);

  // Set icons based on saved state
  iconAdvanced.style.display = startMinimal ? 'block' : 'none';
  iconMinimal.style.display = startMinimal ? 'none' : 'block';
  if (mobIconAdvanced) mobIconAdvanced.style.display = startMinimal ? 'block' : 'none';
  if (mobIconMinimal) mobIconMinimal.style.display = startMinimal ? 'none' : 'block';

  function toggleAesthetics() {
    document.body.classList.toggle('minimal-mode');
    const isMinimal = document.body.classList.contains('minimal-mode');
    localStorage.setItem('jeevitha-animations', isMinimal ? 'minimal' : 'advanced');
    
    updateTooltipState(isMinimal);

    // Fade out tooltip after click
    if (animationTooltip) {
      setTimeout(() => {
        animationTooltip.classList.add('hidden');
      }, 2500);
    }

    // Update navbar icons
    iconAdvanced.style.display = isMinimal ? 'block' : 'none';
    iconMinimal.style.display = isMinimal ? 'none' : 'block';

    // Update mobile bar icons
    if (mobIconAdvanced) mobIconAdvanced.style.display = isMinimal ? 'block' : 'none';
    if (mobIconMinimal) mobIconMinimal.style.display = isMinimal ? 'none' : 'block';

    if (!isMinimal) {
      startThreeEngine(); // Lazy-load Three.js if animations are enabled
    }
  }

  aestheticsToggle.addEventListener('click', toggleAesthetics);

  // Mobile Aesthetics Toggle (in auto-scroll bar)
  const mobileAestheticsToggle = document.getElementById('mobileAestheticsToggle');
  if (mobileAestheticsToggle) {
    mobileAestheticsToggle.addEventListener('click', toggleAesthetics);
  }

  // ----------------------------------------------------------------
  // 2. Mobile Menu Toggle
  // ----------------------------------------------------------------
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ----------------------------------------------------------------
  // 3. Active Nav Link on Scroll
  // ----------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const scrollProgressBar = document.getElementById('scrollProgress');
  const orb1 = document.getElementById('orb1');
  const orb2 = document.getElementById('orb2');
  const orb3 = document.getElementById('orb3');

  function updateActiveNav() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = scrollPercent + '%';
    }

    // Parallax translation for background glowing orbs
    if (orb1) orb1.style.transform = `translate3d(0, ${scrollTop * 0.12}px, 0)`;
    if (orb2) orb2.style.transform = `translate3d(0, ${-scrollTop * 0.08}px, 0)`;
    if (orb3) orb3.style.transform = `translate3d(0, ${scrollTop * 0.04}px, 0)`;

    const scrollPos = window.scrollY + window.innerHeight / 3;

    let currentSection = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos <= bottom) {
        currentSection = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === '#' + currentSection) {
        item.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ----------------------------------------------------------------
  // 4. Scroll Animations (IntersectionObserver)
  // ----------------------------------------------------------------
  const animateElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    animateElements.forEach(el => observer.observe(el));
  } else {
    animateElements.forEach(el => el.classList.add('is-visible'));
  }

  // ----------------------------------------------------------------
  // 5. Interactive Background Canvas (Advanced Neural Data Stream)
  // ----------------------------------------------------------------
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let mouse = { x: -1000, y: -1000 };

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = -1000;
      mouse.y = -1000;
    });
    
    function triggerBurst(cx, cy, color) {
      shockwaves.push(new Shockwave(cx, cy, color));
      nodes.forEach(n => {
        const dx = n.x - cx;
        const dy = n.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 400) {
          const force = (400 - dist) / 400;
          n.vx += (dx / dist) * force * 20;
          n.vy += (dy / dist) * force * 20;
        }
      });
      nodes.forEach(n => {
        const dx = n.x - cx;
        const dy = n.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 250) {
           pulses.push(new Pulse({x: cx, y: cy}, n, Math.random() * 0.04 + 0.03, color));
        }
      });
    }

    window.addEventListener('click', (e) => {
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      const color = theme === 'dark' ? '#00e5ff' : '#4f46e5';
      triggerBurst(e.clientX, e.clientY, color);
    });

    let nodes = [];
    let pulses = [];
    let shockwaves = [];
    const nodeCount = Math.min(Math.floor((width * height) / 10000), 100);

    class Shockwave {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.radius = 0;
        this.color = color;
        this.opacity = 1;
      }
      update() {
        this.radius += 10;
        this.opacity -= 0.02;
      }
      draw(ctx) {
        if (this.opacity <= 0) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.globalAlpha = 1.0;
      }
    }

    class Node {
      constructor(id) {
        this.id = id;
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 0.5;
        this.connections = [];
      }
      
      update() {
        this.vx *= 0.94;
        this.vy *= 0.94;
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed < 0.3) {
          this.vx += (Math.random() - 0.5) * 0.1;
          this.vy += (Math.random() - 0.5) * 0.1;
        }

        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0) { this.x = 0; this.vx *= -1; }
        if (this.x > width) { this.x = width; this.vx *= -1; }
        if (this.y < 0) { this.y = 0; this.vy *= -1; }
        if (this.y > height) { this.y = height; this.vy *= -1; }
      }
      
      draw(ctx, color) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    }

    class Pulse {
      constructor(startNode, endNode, speed, color) {
        this.start = startNode;
        this.end = endNode;
        this.progress = 0;
        this.speed = speed;
        this.color = color;
      }
      update() { this.progress += this.speed; }
      draw(ctx) {
        const x = this.start.x + (this.end.x - this.start.x) * this.progress;
        const y = this.start.y + (this.end.y - this.start.y) * this.progress;
        
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        
        const trailLength = 0.15;
        const trailStartProgress = Math.max(0, this.progress - trailLength);
        const startX = this.start.x + (this.end.x - this.start.x) * trailStartProgress;
        const startY = this.start.y + (this.end.y - this.start.y) * trailStartProgress;
        
        const gradient = ctx.createLinearGradient(startX, startY, x, y);
        gradient.addColorStop(0, 'rgba(0,0,0,0)');
        gradient.addColorStop(1, this.color);

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
    }

    function init() {
      nodes = [];
      pulses = [];
      shockwaves = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node(i));
      }
    }

    init();
    let lastScrollY = window.scrollY;
    let time = 0;

    function draw() {
      ctx.clearRect(0, 0, width, height);

      if (document.body.classList.contains('minimal-mode')) {
        requestAnimationFrame(draw);
        return;
      }
      
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      const isDark = theme === 'dark';
      
      const nodeColor = isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.3)';
      const lineBase = isDark ? '99, 102, 241' : '79, 70, 229';
      const pulseColor = isDark ? '#00e5ff' : '#4f46e5';

      const currentScrollY = window.scrollY;
      const scrollDiff = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      time += 0.02;

      nodes.forEach(n => {
        n.y -= scrollDiff * 0.15;
        if (n.y > height) n.y = 0;
        if (n.y < 0) n.y = height;
        n.update();
        n.connections = [];
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 16900) {
            nodes[i].connections.push(nodes[j]);
            nodes[j].connections.push(nodes[i]);

            const dist = Math.sqrt(distSq);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineBase}, ${0.25 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();

            if (Math.random() < 0.001) {
              pulses.push(new Pulse(nodes[i], nodes[j], Math.random() * 0.015 + 0.015, pulseColor));
            }
          }
        }
      }

      const mouseActive = mouse.x !== -1000;
      if (mouseActive) {
        ctx.save();
        ctx.translate(mouse.x, mouse.y);
        ctx.rotate(time);
        ctx.beginPath();
        ctx.arc(0, 0, 25, 0, Math.PI * 1.5);
        ctx.strokeStyle = `rgba(${lineBase}, 0.8)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        
        ctx.rotate(-time * 1.5);
        ctx.beginPath();
        ctx.arc(0, 0, 35, 0, Math.PI * 1.2);
        ctx.strokeStyle = pulseColor;
        ctx.lineWidth = 1;
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(-4, 0); ctx.lineTo(4, 0);
        ctx.moveTo(0, -4); ctx.lineTo(0, 4);
        ctx.strokeStyle = pulseColor;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        nodes.forEach(n => {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 220) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineBase}, ${0.5 * (1 - dist / 220)})`;
            ctx.lineWidth = 1.2;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();

            n.x -= dx * 0.02;
            n.y -= dy * 0.02;

            if (Math.random() < 0.015) {
              pulses.push(new Pulse(n, mouse, Math.random() * 0.03 + 0.03, pulseColor));
            }
          }
        });
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].update();
        pulses[i].draw(ctx);
        if (pulses[i].progress >= 1) {
          pulses.splice(i, 1);
        }
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        shockwaves[i].update();
        shockwaves[i].draw(ctx);
        if (shockwaves[i].opacity <= 0) {
          shockwaves.splice(i, 1);
        }
      }

      nodes.forEach(n => n.draw(ctx, nodeColor));
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ----------------------------------------------------------------
     Auto-Scroll Engine (Mobile)
     ---------------------------------------------------------------- */
  const autoScrollWidget = document.getElementById('autoScrollWidget');
  if (autoScrollWidget) {
    const toggleBtn = document.getElementById('toggleScrollBtn');
    const speedBtns = document.querySelectorAll('.speed-btn');
    
    let isAutoScrolling = false;
    let scrollSpeed = 1; 
    let scrollDirection = 1; 
    let autoScrollRaf = null;
    let isUserScrolling = false;
    let scrollTimeout;

    window.addEventListener('touchstart', () => { isUserScrolling = true; }, {passive: true});
    window.addEventListener('touchend', () => { isUserScrolling = false; }, {passive: true});
    window.addEventListener('wheel', () => { 
      isUserScrolling = true; 
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => { isUserScrolling = false; }, 500);
    }, {passive: true});

    function autoScrollLoop() {
      if (!isAutoScrolling) return;

      if (!isUserScrolling) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        
        if (window.scrollY >= maxScroll - 2 && scrollDirection === 1) {
          scrollDirection = -1;
        } else if (window.scrollY <= 1 && scrollDirection === -1) {
          scrollDirection = 1;
        }

        window.scrollBy(0, scrollSpeed * scrollDirection * 1.5);
      }
      
      autoScrollRaf = requestAnimationFrame(autoScrollLoop);
    }

    toggleBtn.addEventListener('click', () => {
      isAutoScrolling = !isAutoScrolling;
      if (isAutoScrolling) {
        document.documentElement.style.scrollBehavior = 'auto';
        toggleBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
        toggleBtn.classList.add('playing');
        autoScrollRaf = requestAnimationFrame(autoScrollLoop);
      } else {
        document.documentElement.style.scrollBehavior = '';
        toggleBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';
        toggleBtn.classList.remove('playing');
        cancelAnimationFrame(autoScrollRaf);
      }
    });

    speedBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        speedBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        scrollSpeed = parseInt(e.target.getAttribute('data-speed'));
      });
    });

    const minMaxBtn = document.getElementById('minMaxBtn');
    let isMinimized = false;
    
    if (minMaxBtn) {
      minMaxBtn.addEventListener('click', () => {
        isMinimized = !isMinimized;
        if (isMinimized) {
          autoScrollWidget.classList.add('minimized');
          minMaxBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
        } else {
          autoScrollWidget.classList.remove('minimized');
          minMaxBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
        }
      });
    }
  }

  /* ----------------------------------------------------------------
     Scroll to Top Button (Global)
     ---------------------------------------------------------------- */
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }, {passive: true});

    scrollTopBtn.addEventListener('click', () => {
      const toggleScrollBtn = document.getElementById('toggleScrollBtn');
      if (toggleScrollBtn && toggleScrollBtn.classList.contains('playing')) {
        toggleScrollBtn.click();
      }

      document.documentElement.style.scrollBehavior = 'smooth';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------------
     Three.js — Holographic Skills Atom Reactor
     ---------------------------------------------------------------- */
  let isThreeInitialized = false;

  window.initThreeEngine = function() {
    const container3d = document.getElementById('about3DContainer');
    if (!container3d || isThreeInitialized) return;
    if (typeof THREE === 'undefined') return;

    isThreeInitialized = true;

    const skills = [
      'Java', 'Spring Boot', 'Angular', 'Flutter', 'FastAPI',
      'MySQL', 'Python', 'Dart', 'Firebase', 'TypeScript',
      'Jenkins', 'CI/CD', 'REST APIs', 'Git', 'PostgreSQL'
    ];

    let scene, camera, renderer, group, clock;
    let core, coreGlow, orbits = [], electronMeshes = [], trailSystems = [];
    let scanPlane;
    let mouse = new THREE.Vector2(-1000, -1000);
    let targetRotX = 0, targetRotY = 0, rotX = 0, rotY = 0;
    let isDragging = false, prevMouse = { x: 0, y: 0 };

    function glowTex(r, g, b) {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const ctx = c.getContext('2d');
      const gr = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, `rgba(${r},${g},${b},1)`);
      gr.addColorStop(0.3, `rgba(${r},${g},${b},0.6)`);
      gr.addColorStop(0.6, `rgba(${r},${g},${b},0.15)`);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    }

    function makeLabel(text) {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const c = document.createElement('canvas');
      c.width = 256; c.height = 64;
      const ctx = c.getContext('2d');

      const px = 20, py = 10, pw = 216, ph = 44, pr = 22;
      ctx.beginPath();
      ctx.moveTo(px + pr, py);
      ctx.arcTo(px + pw, py, px + pw, py + ph, pr);
      ctx.arcTo(px + pw, py + ph, px, py + ph, pr);
      ctx.arcTo(px, py + ph, px, py, pr);
      ctx.arcTo(px, py, px + pw, py, pr);
      ctx.closePath();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(241, 245, 249, 0.9)';
      ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(99, 102, 241, 0.5)' : 'rgba(79, 70, 229, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = 'bold 20px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.fillText(text, 128, 32);

      const tex = new THREE.CanvasTexture(c);
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
      const s = new THREE.Sprite(mat);
      s.scale.set(1.6, 0.4, 1);
      return s;
    }

    function buildCore() {
      const geo = new THREE.IcosahedronGeometry(0.35, 3);
      const mat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.9 });
      core = new THREE.Mesh(geo, mat);
      group.add(core);

      const glowMat = new THREE.SpriteMaterial({
        map: glowTex(0, 229, 255),
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.7,
        depthWrite: false
      });
      coreGlow = new THREE.Sprite(glowMat);
      coreGlow.scale.set(3, 3, 1);
      group.add(coreGlow);

      const shellGeo = new THREE.IcosahedronGeometry(0.55, 1);
      const shellMat = new THREE.MeshBasicMaterial({ color: 0x4f46e5, wireframe: true, transparent: true, opacity: 0.35 });
      const shell = new THREE.Mesh(shellGeo, shellMat);
      group.add(shell);
    }

    function buildOrbits() {
      const orbitConfigs = [
        { radius: 1.6, tilt: [Math.PI * 0.1, 0], speed: 0.6, color: 0x00e5ff },
        { radius: 2.1, tilt: [Math.PI * 0.45, Math.PI * 0.15], speed: -0.4, color: 0x6366f1 },
        { radius: 2.6, tilt: [-Math.PI * 0.2, Math.PI * 0.5], speed: 0.3, color: 0x38bdf8 }
      ];

      let skillIdx = 0;

      orbitConfigs.forEach((cfg) => {
        const ringGeo = new THREE.TorusGeometry(cfg.radius, 0.012, 8, 128);
        const ringMat = new THREE.MeshBasicMaterial({
          color: cfg.color, transparent: true, opacity: 0.25,
          blending: THREE.AdditiveBlending
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.set(cfg.tilt[0], cfg.tilt[1], 0);
        group.add(ring);

        const electronsPerOrbit = Math.ceil(skills.length / orbitConfigs.length);
        const orbitElectrons = [];

        for (let e = 0; e < electronsPerOrbit && skillIdx < skills.length; e++, skillIdx++) {
          const angle = (e / electronsPerOrbit) * Math.PI * 2;

          const eGeo = new THREE.SphereGeometry(0.08, 16, 16);
          const eMat = new THREE.MeshBasicMaterial({ color: cfg.color });
          const eMesh = new THREE.Mesh(eGeo, eMat);

          const eGlowMat = new THREE.SpriteMaterial({
            map: glowTex((cfg.color >> 16) & 255, (cfg.color >> 8) & 255, cfg.color & 255),
            blending: THREE.AdditiveBlending, transparent: true, opacity: 0.8, depthWrite: false
          });
          const eGlow = new THREE.Sprite(eGlowMat);
          eGlow.scale.set(0.8, 0.8, 1);
          eMesh.add(eGlow);

          const label = makeLabel(skills[skillIdx]);
          label.position.y = 0.35;
          eMesh.add(label);

          group.add(eMesh);

          const trailCount = 30;
          const trailGeo = new THREE.BufferGeometry();
          const trailPositions = new Float32Array(trailCount * 3);
          trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));

          const trailMat = new THREE.PointsMaterial({
            size: 0.06, color: cfg.color,
            transparent: true, opacity: 0.4,
            blending: THREE.AdditiveBlending, depthWrite: false
          });
          const trail = new THREE.Points(trailGeo, trailMat);
          group.add(trail);

          const electronData = {
            mesh: eMesh,
            trail: trail,
            trailPositions: [],
            angle: angle,
            radius: cfg.radius,
            tiltX: cfg.tilt[0],
            tiltY: cfg.tilt[1],
            speed: cfg.speed,
            color: cfg.color
          };

          for (let t = 0; t < trailCount; t++) {
            electronData.trailPositions.push(new THREE.Vector3());
          }

          orbitElectrons.push(electronData);
          electronMeshes.push(electronData);
        }

        orbits.push({ ring, electrons: orbitElectrons, config: cfg });
      });
    }

    function buildScanPlane() {
      const geo = new THREE.PlaneGeometry(8, 0.03);
      const mat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff, transparent: true, opacity: 0.15,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide
      });
      scanPlane = new THREE.Mesh(geo, mat);
      group.add(scanPlane);
    }

    function buildDust() {
      const count = 200;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 7;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 7;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 7;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.02, color: 0x6366f1, transparent: true, opacity: 0.3,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      group.add(new THREE.Points(geo, mat));
    }

    function init3D() {
      const W = container3d.clientWidth || 300;
      const H = container3d.clientHeight || 300;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100);
      camera.position.z = 6;
      clock = new THREE.Clock();

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container3d.appendChild(renderer.domElement);

      group = new THREE.Group();
      scene.add(group);

      buildCore();
      buildOrbits();
      buildScanPlane();
      buildDust();

      container3d.addEventListener('mousedown', (e) => { isDragging = true; prevMouse = { x: e.clientX, y: e.clientY }; });
      container3d.addEventListener('mousemove', (e) => {
        const r = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
        if (!isDragging) return;
        targetRotY += (e.clientX - prevMouse.x) * 0.005;
        targetRotX += (e.clientY - prevMouse.y) * 0.005;
        prevMouse = { x: e.clientX, y: e.clientY };
      });
      container3d.addEventListener('mouseleave', () => { isDragging = false; mouse.set(-1000, -1000); });
      document.addEventListener('mouseup', () => { isDragging = false; });

      container3d.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) { isDragging = true; prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }
      }, { passive: true });
      container3d.addEventListener('touchmove', (e) => {
        if (!isDragging || !e.touches.length) return;
        targetRotY += (e.touches[0].clientX - prevMouse.x) * 0.008;
        targetRotX += (e.touches[0].clientY - prevMouse.y) * 0.008;
        prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }, { passive: true });
      container3d.addEventListener('touchend', () => { isDragging = false; }, false);

      window.addEventListener('resize', () => {
        if (!renderer || !camera) return;
        camera.aspect = container3d.clientWidth / container3d.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container3d.clientWidth, container3d.clientHeight);
      });

      animate();
    }

    const themeObserver = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        if (m.attributeName === 'data-theme') {
          let skillIdx = 0;
          electronMeshes.forEach((ed) => {
            ed.mesh.children.forEach((child) => {
              if (child.isSprite && child.scale.x > 1) {
                child.material.map.dispose();
                child.material.dispose();
                ed.mesh.remove(child);
              }
            });
            if (skillIdx < skills.length) {
              const newLabel = makeLabel(skills[skillIdx]);
              newLabel.position.y = 0.35;
              ed.mesh.add(newLabel);
            }
            skillIdx++;
          });
        }
      });
    });
    themeObserver.observe(document.documentElement, { attributes: true });

    function animate() {
      requestAnimationFrame(animate);
      if (document.body.classList.contains('minimal-mode')) return;

      const t = clock.getElapsedTime();

      if (!isDragging) { targetRotY += 0.001; }
      rotX += (targetRotX - rotX) * 0.04;
      rotY += (targetRotY - rotY) * 0.04;
      group.rotation.x = rotX;
      group.rotation.y = rotY;

      const pulse = 1 + Math.sin(t * 3) * 0.15;
      core.scale.set(pulse, pulse, pulse);
      coreGlow.material.opacity = 0.5 + Math.sin(t * 4) * 0.2;
      coreGlow.scale.set(2.5 + Math.sin(t * 2) * 0.5, 2.5 + Math.sin(t * 2) * 0.5, 1);

      scanPlane.position.y = Math.sin(t * 0.8) * 3;
      scanPlane.material.opacity = 0.08 + Math.abs(Math.sin(t * 0.8)) * 0.08;

      electronMeshes.forEach((ed) => {
        ed.angle += ed.speed * 0.01;

        let x = ed.radius * Math.cos(ed.angle);
        let y = ed.radius * Math.sin(ed.angle);
        let z = 0;

        const cosX = Math.cos(ed.tiltX), sinX = Math.sin(ed.tiltX);
        const cosY = Math.cos(ed.tiltY), sinY = Math.sin(ed.tiltY);

        let y1 = y * cosX - z * sinX;
        let z1 = y * sinX + z * cosX;
        let x2 = x * cosY + z1 * sinY;
        let z2 = -x * sinY + z1 * cosY;

        ed.mesh.position.set(x2, y1, z2);

        ed.trailPositions.unshift(new THREE.Vector3(x2, y1, z2));
        ed.trailPositions.pop();

        const trailArr = ed.trail.geometry.attributes.position.array;
        for (let i = 0; i < ed.trailPositions.length; i++) {
          trailArr[i * 3] = ed.trailPositions[i].x;
          trailArr[i * 3 + 1] = ed.trailPositions[i].y;
          trailArr[i * 3 + 2] = ed.trailPositions[i].z;
        }
        ed.trail.geometry.attributes.position.needsUpdate = true;
      });

      renderer.render(scene, camera);
    }

    init3D();
  }

})();
