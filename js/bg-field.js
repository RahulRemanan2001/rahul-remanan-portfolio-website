/**
 * Interactive Background Field Animation
 * Inspired by Varun Sood's portfolio (varunsood.vercel.app)
 * Adapted for Rahul Remanan's light & crimson red theme
 * 
 * Features:
 * - Responsive dot grid lattice with scroll parallax
 * - Interactive cursor deflection physics (warp & repulsion)
 * - Proximity illumination in theme crimson red
 * - Interactive shockwaves/ripple pulses on click
 * - Spontaneous traveling data packets (beams) along grid lines
 * - High-DPI retina display support & battery-saving idle detection
 * - Respects prefers-reduced-motion
 */

(function () {
  'use strict';

  function initBackgroundField() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configuration
    const GRID_SPACING = 34; // distance between grid dots in px
    const MOUSE_RADIUS = 170; // interaction radius around cursor in px
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Theme Colors
    let accentColor = '#e90419';
    const computedAccent = getComputedStyle(document.documentElement).getPropertyValue('--primary-red').trim();
    if (computedAccent) {
      accentColor = computedAccent;
    }
    const defaultDotColor = 'rgba(15, 23, 42, 0.08)'; // Subtle slate dot on light theme

    // State
    let dpr = 1;
    let width = 0;
    let height = 0;
    let mouseX = -9999;
    let mouseY = -9999;
    let lastMouseMoveTime = -9999;
    let lastScrollY = -1;
    let isDirty = true;
    let lastFrameTime = 0;
    let nextPacketSpawnTime = 1200;

    // Collections
    const ripples = []; // Expanding click ripples
    const packets = []; // Autonomous shooting data packet beams

    /**
     * Resize canvas to viewport with DPI scaling
     */
    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      isDirty = true;
    }

    /**
     * Mouse pointer move handler
     */
    function onPointerMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      lastMouseMoveTime = performance.now();
      isDirty = true;
    }

    /**
     * Mouse pointer leave handler
     */
    function onPointerLeave() {
      mouseX = -9999;
      mouseY = -9999;
      isDirty = true;
    }

    /**
     * Dispatch an expanding shockwave pulse
     */
    function pulse(x, y, color, scaleFactor) {
      if (prefersReducedMotion) return;
      if (ripples.length > 8) ripples.shift();
      const scale = scaleFactor || 1;
      ripples.push({
        x: x,
        y: y,
        r: 0,
        max: 250 * scale + 50,
        speed: 520 + 160 * scale,
        color: color || accentColor
      });
      isDirty = true;
    }

    /**
     * Main rendering cycle
     */
    function render(now, dt, scrollY) {
      const parallaxOffsetY = prefersReducedMotion ? 0 : -(scrollY * 0.18 % GRID_SPACING);
      const activeDots = []; // [x, y, intensity, color]

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Advance expanding shockwave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.r += rip.speed * dt;
        if (rip.r > rip.max) {
          ripples.splice(i, 1);
        }
      }

      // 2. Compute grid dot displacement and build standard dots path
      ctx.fillStyle = defaultDotColor;
      ctx.beginPath();

      for (let y = parallaxOffsetY; y < height + GRID_SPACING; y += GRID_SPACING) {
        for (let x = GRID_SPACING / 2; x < width; x += GRID_SPACING) {
          let intensity = 0;
          let displacedX = x;
          let displacedY = y;
          let dotColor = accentColor;

          // Proximity to mouse cursor (physics deflection & glow)
          const dxMouse = x - mouseX;
          const dyMouse = y - mouseY;
          const distSqMouse = dxMouse * dxMouse + dyMouse * dyMouse;

          if (distSqMouse < MOUSE_RADIUS * MOUSE_RADIUS) {
            const dist = Math.sqrt(distSqMouse) || 1;
            const factor = 1 - dist / MOUSE_RADIUS;
            intensity = factor * 0.85;
            // Smooth repulsion push away from mouse
            const push = factor * factor * 9;
            displacedX += (dxMouse / dist) * push;
            displacedY += (dyMouse / dist) * push;
          }

          // Proximity to shockwave wavefronts
          for (let r = 0; r < ripples.length; r++) {
            const rip = ripples[r];
            const dxRip = x - rip.x;
            const dyRip = y - rip.y;
            const distRip = Math.sqrt(dxRip * dxRip + dyRip * dyRip) || 1;
            const waveDelta = Math.abs(distRip - rip.r);

            if (waveDelta < 46) {
              const waveIntensity = (1 - waveDelta / 46) * (1 - rip.r / rip.max);
              if (waveIntensity > intensity) {
                intensity = waveIntensity;
                dotColor = rip.color;
              }
              // Wavefront deflection kick
              const wavePush = waveIntensity * 12;
              displacedX += (dxRip / distRip) * wavePush;
              displacedY += (dyRip / distRip) * wavePush;
            }
          }

          // Partition into active/glowing vs static standard dots
          if (intensity > 0.03) {
            activeDots.push(displacedX, displacedY, intensity, dotColor);
          } else {
            ctx.rect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
      ctx.fill();

      // 3. Render active, glowing dots with variable scale and alpha
      const activeCount = activeDots.length;
      for (let i = 0; i < activeCount; i += 4) {
        const dotX = activeDots[i];
        const dotY = activeDots[i + 1];
        const dotIntensity = activeDots[i + 2];
        const dotClr = activeDots[i + 3];

        const size = 1.5 + dotIntensity * 2.4;
        ctx.globalAlpha = Math.min(1, 0.18 + dotIntensity * 0.78);
        ctx.fillStyle = dotClr;
        ctx.fillRect(dotX - size / 2, dotY - size / 2, size, size);
      }

      // 4. Update and render autonomous data packet beams (circuit tracers)
      for (let i = packets.length - 1; i >= 0; i--) {
        const pkt = packets[i];
        pkt.pos += pkt.speed * dt;
        const limit = pkt.isHorizontal ? width : height;
        if (pkt.pos > limit + 80) {
          packets.splice(i, 1);
          continue;
        }

        ctx.fillStyle = pkt.color;
        // 7-segment comet trail
        for (let seg = 0; seg < 7; seg++) {
          const trailPos = pkt.pos - seg * 7;
          const px = pkt.isHorizontal
            ? (pkt.dir > 0 ? trailPos : width - trailPos)
            : (GRID_SPACING / 2 + pkt.lane * GRID_SPACING);
          const py = pkt.isHorizontal
            ? (parallaxOffsetY + pkt.lane * GRID_SPACING)
            : (pkt.dir > 0 ? trailPos : height - trailPos);

          ctx.globalAlpha = 0.65 * (1 - seg / 7);
          ctx.fillRect(px - 1.25, py - 1.25, 2.5, 2.5);
        }
      }

      ctx.globalAlpha = 1;
    }

    /**
     * Animation frame handler
     */
    function tick(timestamp) {
      if (document.hidden) {
        lastFrameTime = timestamp;
        requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(0.05, (timestamp - lastFrameTime) / 1000 || 0);
      lastFrameTime = timestamp;
      const scrollY = window.scrollY || 0;

      if (prefersReducedMotion) {
        if (isDirty) {
          isDirty = false;
          render(timestamp, 0, 0);
        }
        requestAnimationFrame(tick);
        return;
      }

      // Spawn traveling packet beams periodically
      if (timestamp > nextPacketSpawnTime && packets.length < 6) {
        nextPacketSpawnTime = timestamp + 700 + Math.random() * 1600;
        const isHorizontal = Math.random() < 0.65;
        const maxLanes = Math.floor((isHorizontal ? height : width) / GRID_SPACING);
        const lane = Math.floor(Math.random() * Math.max(1, maxLanes));
        packets.push({
          isHorizontal: isHorizontal,
          lane: lane,
          dir: Math.random() < 0.5 ? 1 : -1,
          pos: -20,
          speed: 160 + Math.random() * 220,
          color: accentColor
        });
      }

      if (scrollY !== lastScrollY) {
        isDirty = true;
      }
      lastScrollY = scrollY;

      // Check if continuous animation is active
      const hasActiveElements = ripples.length > 0 || packets.length > 0 || (timestamp - lastMouseMoveTime < 400);

      if (isDirty || hasActiveElements) {
        isDirty = false;
        render(timestamp, dt, scrollY);
      }

      requestAnimationFrame(tick);
    }

    // Scroll progress bar handling (matching Varun Sood header indicator)
    const scrollProg = document.getElementById('scrollProg');
    function updateScrollProgress() {
      if (!scrollProg) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max((window.scrollY || 0) / docHeight, 0), 1) : 0;
      scrollProg.style.transform = `scaleX(${progress})`;
    }

    // Listeners
    window.addEventListener('resize', () => {
      resize();
      updateScrollProgress();
    });

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Trigger shockwave pulse on click
    window.addEventListener('pointerdown', (e) => {
      pulse(e.clientX, e.clientY, accentColor, 0.5);
    }, { passive: true });

    window.addEventListener('scroll', () => {
      isDirty = true;
      updateScrollProgress();
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        isDirty = true;
        lastFrameTime = performance.now();
      }
    });

    // Initialize
    resize();
    updateScrollProgress();
    requestAnimationFrame((ts) => {
      lastFrameTime = ts;
      tick(ts);
    });

    // Expose global controller
    window.portfolioBgField = {
      pulse: pulse,
      resize: resize,
      setAccent: function (color) {
        accentColor = color;
        isDirty = true;
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBackgroundField);
  } else {
    initBackgroundField();
  }
})();
