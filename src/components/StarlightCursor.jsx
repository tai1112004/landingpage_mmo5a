import { useEffect, useRef } from 'react';

const STAR_COLORS = [
  '255, 255, 255', // Trắng tinh
  '250, 204, 21',  // Vàng ánh sao (#facc15)
  '134, 239, 172', // Xanh ngọc sáng (#86efac)
];

const FIREWORK_COLORS = [
  '250, 204, 21',  // Vàng rực (#facc15)
  '74, 222, 128',  // Xanh neon (#4ade80)
  '255, 255, 255', // Trắng sáng
  '253, 224, 71',  // Vàng chanh
  '52, 211, 153',  // Ngọc lục bảo
];

/**
 * Hiệu ứng bầu trời đêm (chỉ bật ở giao diện Tối):
 * 1. Ánh sao lấp lánh quanh con trỏ chuột khi di chuyển.
 * 2. Sao băng rơi theo đợt nhẹ nhàng (3–5 vệt mỗi 5–9.5 giây).
 * 3. Click chuột: bắn pháo hoa từ dưới màn hình lên và nổ đúng tại vị trí click.
 */
export default function StarlightCursor({ enabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isTouchOnly =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const meteors = [];
    const rockets = [];
    const sparks = [];
    let rafId = null;
    let meteorTimer = null;
    let lastSpawn = 0;

    const ensureLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnStars = (x, y) => {
      const count = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 6 + Math.random() * 44;
        const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
        particles.push({
          x: x + Math.cos(angle) * radius,
          y: y + Math.sin(angle) * radius,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45 - 0.2,
          size: 1.4 + Math.random() * 2.2,
          alpha: 0.75 + Math.random() * 0.25,
          decay: 0.014 + Math.random() * 0.015,
          isSparkle: Math.random() > 0.45,
          color,
        });
      }
      if (particles.length > 90) {
        particles.splice(0, particles.length - 90);
      }
    };

    const spawnMeteor = () => {
      const startX = width * (0.35 + Math.random() * 0.6);
      const startY = Math.random() * (height * 0.22);
      const speed = 9 + Math.random() * 4;
      const angle = Math.PI * (0.72 + Math.random() * 0.1);

      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 110 + Math.random() * 60,
        alpha: 0,
        life: 0,
        maxLife: 55 + Math.floor(Math.random() * 25),
      });

      ensureLoop();
    };

    const spawnMeteorShower = () => {
      const count = 3 + Math.floor(Math.random() * 3); // 3-5 sao băng mỗi đợt
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          if (!document.hidden) {
            spawnMeteor();
          }
        }, i * (160 + Math.random() * 140));
      }
    };

    const scheduleNextMeteor = () => {
      const delay = 5000 + Math.random() * 4500;
      meteorTimer = setTimeout(() => {
        if (!document.hidden) {
          spawnMeteorShower();
        }
        scheduleNextMeteor();
      }, delay);
    };

    // Bắn pháo hoa từ đáy màn hình lên đúng điểm (targetX, targetY)
    const launchFirework = (targetX, targetY) => {
      const startX = targetX + (Math.random() - 0.5) * 70;
      const startY = height + 12;
      const color =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

      rockets.push({
        startX,
        startY,
        x: startX,
        y: startY,
        prevX: startX,
        prevY: startY,
        targetX,
        targetY,
        progress: 0,
        speed: 0.042 + Math.random() * 0.012, // ~0.35-0.4s bay lên
        color,
      });

      ensureLoop();
    };

    const explodeFirework = (x, y, baseColor) => {
      const count = 26 + Math.floor(Math.random() * 10);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 2.2 + Math.random() * 4.4;
        const color =
          Math.random() > 0.35
            ? baseColor
            : FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

        sparks.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.014,
          size: 1.6 + Math.random() * 1.6,
          color,
        });
      }
      if (sparks.length > 220) {
        sparks.splice(0, sparks.length - 220);
      }
    };

    const drawFourPointStar = (x, y, size, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.beginPath();
      const outer = size * 2.1;
      const inner = size * 0.45;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Đốm sao quanh chuột
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.5);
        glow.addColorStop(0, `rgba(${p.color}, ${p.alpha * 0.6})`);
        glow.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3.5, 0, Math.PI * 2);
        ctx.fill();

        if (p.isSparkle) {
          drawFourPointStar(p.x, p.y, p.size, p.color, p.alpha);
        } else {
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Sao băng rơi
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;

        const progress = m.life / m.maxLife;
        m.alpha =
          progress < 0.2
            ? progress / 0.2
            : Math.max(0, 1 - (progress - 0.2) / 0.8);

        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
          continue;
        }

        const speedNorm = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / speedNorm) * m.length;
        const tailY = m.y - (m.vy / speedNorm) * m.length;

        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.65, `rgba(250, 204, 21, ${m.alpha * 0.35})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${m.alpha * 0.95})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        const headGlow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 8);
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
        headGlow.addColorStop(0.4, `rgba(254, 240, 138, ${m.alpha * 0.55})`);
        headGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Tên lửa pháo hoa bay từ dưới lên đúng chỗ click
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.prevX = r.x;
        r.prevY = r.y;
        r.progress = Math.min(1, r.progress + r.speed);

        // Ease-out nhẹ cho cảm giác bắn vút lên rồi chững lại trước khi nổ
        const eased = 1 - Math.pow(1 - r.progress, 2.2);
        r.x = r.startX + (r.targetX - r.startX) * eased;
        r.y = r.startY + (r.targetY - r.startY) * eased;

        ctx.strokeStyle = `rgba(${r.color}, 0.9)`;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(r.prevX, r.prevY);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        const rocketGlow = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, 7);
        rocketGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        rocketGlow.addColorStop(0.5, `rgba(${r.color}, 0.6)`);
        rocketGlow.addColorStop(1, `rgba(${r.color}, 0)`);
        ctx.fillStyle = rocketGlow;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 7, 0, Math.PI * 2);
        ctx.fill();

        if (r.progress >= 1) {
          explodeFirework(r.targetX, r.targetY, r.color);
          rockets.splice(i, 1);
        }
      }

      // 4. Tia pháo hoa bung tỏa & rơi nhẹ
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.prevX = s.x;
        s.prevY = s.y;
        s.vx *= 0.96;
        s.vy = s.vy * 0.96 + 0.065; // Trọng lực nhẹ
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(${s.color}, ${s.alpha})`;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.prevX, s.prevY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      if (
        particles.length > 0 ||
        meteors.length > 0 ||
        rockets.length > 0 ||
        sparks.length > 0
      ) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const handleMouseMove = (e) => {
      if (isTouchOnly) return;
      const now = performance.now();
      if (now - lastSpawn < 24) return;
      lastSpawn = now;

      spawnStars(e.clientX, e.clientY);
      ensureLoop();
    };

    const handleClick = (e) => {
      // Không bắn pháo hoa khi người dùng đang bấm vào ô nhập liệu
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      launchFirework(e.clientX, e.clientY);
    };

    const firstMeteorTimeout = setTimeout(() => {
      if (!document.hidden) spawnMeteorShower();
      scheduleNextMeteor();
    }, 1800);

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      clearTimeout(firstMeteorTimeout);
      if (meteorTimer) clearTimeout(meteorTimer);
      if (rafId) cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
