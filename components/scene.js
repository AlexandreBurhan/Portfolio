// The hero scene, drawn on a canvas: a pile of requests, a gate, and an empty
// week. Nothing crosses the gate until the visitor approves a day.
// Plain functions, no React, so it can be tested in any page.
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const ROWS = 8;
const LABELS = ['Leave', 'Shift swap', 'New access', 'Slots', 'Absence', 'Training', 'Late start', 'Report'];
const PAPER = ['#f4e9f7', '#cdb4da', '#8f6fa3', '#ffffff', '#5d4470'];
const PINK = '#ff5cbf';
const NIGHT = '#1a0f1f';

// Same pile on every visit.
function random(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function createScene(canvas, { still = false } = {}) {
  const ctx = canvas.getContext('2d');
  const rand = random(11);
  const items = DAYS.flatMap((_, day) =>
    LABELS.map((label, row) => ({ day, row, label, u: rand(), v: rand(), tilt: (rand() - 0.5) * 1.5, phase: rand() * 6.3, sent: null, dx: 0, dy: 0 })),
  );
  // Shuffled drawing order, so one day's requests are spread through the pile.
  const order = items.map((item) => [rand(), item]).sort((a, b) => a[0] - b[0]).map((pair) => pair[1]);
  order.forEach((item, i) => {
    item.paper = PAPER[i % PAPER.length];
  });
  const pointer = { x: -999, y: -999 };
  let g = null;
  let frame = 0;
  let visible = true;

  function layout() {
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const narrow = W <= 1100;
    const margin = Math.max(narrow ? 16 : 40, (W - 1320) / 2);
    const cw = W - margin * 2;
    const gap = narrow ? 4 : 6;
    const grid = narrow
      ? { x: margin + 34, y: H * 0.58, w: cw - 34, h: H * 0.39 }
      : { x: margin + cw * 0.6, y: 34, w: cw * 0.4, h: H - 62 };
    g = {
      W,
      H,
      narrow,
      gap,
      grid,
      cellW: (grid.w - gap * 4) / 5,
      cellH: (grid.h - gap * (ROWS - 1)) / ROWS,
      pile: narrow ? { x: margin + 34, y: 24, w: cw - 68, h: H * 0.27 } : { x: margin + 40, y: 34, w: cw * 0.33, h: H - 84 },
      gate: narrow ? { x: W / 2, y: H * 0.42 } : { x: margin + cw * 0.49, y: H * 0.44 },
    };
    const box = canvas.parentElement.style;
    box.setProperty('--gate-x', `${g.gate.x}px`);
    box.setProperty('--gate-y', `${g.gate.y}px`);
  }

  function chip(x, y, r, w, h, fill, label, ink) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(r);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 4);
    ctx.fill();
    if (w > 76) {
      ctx.fillStyle = ink;
      ctx.font = `600 ${Math.min(14, h * 0.46)}px ${getComputedStyle(canvas).fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, 1);
    }
    ctx.restore();
  }

  function draw(now) {
    const { W, H, grid, cellW, cellH, gap, gate, pile, narrow } = g;
    ctx.clearRect(0, 0, W, H);
    const font = getComputedStyle(canvas).fontFamily;

    // The empty week.
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#4f3a5c';
    ctx.fillStyle = '#bda9c9';
    ctx.font = `500 13px ${font}`;
    ctx.textBaseline = 'alphabetic';
    for (let d = 0; d < 5; d += 1) {
      const x = grid.x + d * (cellW + gap);
      ctx.textAlign = 'center';
      ctx.fillText(DAYS[d].slice(0, 3), x + cellW / 2, grid.y - 10);
      for (let r = 0; r < ROWS; r += 1) {
        ctx.beginPath();
        ctx.roundRect(x + 0.5, grid.y + r * (cellH + gap) + 0.5, cellW - 1, cellH - 1, 4);
        ctx.stroke();
      }
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let r = 0; r < ROWS; r += 2) ctx.fillText(`${9 + r / 2}:00`, grid.x - 8, grid.y + r * (cellH + gap) + cellH / 2);

    // The gate: a line that opens while approved requests go through.
    const moving = items.some((item) => item.sent !== null && now - item.sent > 0 && now - item.sent < 1300);
    g.open = (g.open || 0) + ((moving ? 1 : 0) - (g.open || 0)) * (still ? 1 : 0.12);
    ctx.fillStyle = PINK;
    const hole = 30 + g.open * 46;
    if (narrow) {
      ctx.fillRect(0, gate.y - 1, W / 2 - hole - 70, 2);
      ctx.fillRect(W / 2 + hole + 70, gate.y - 1, W, 2);
    } else {
      ctx.fillRect(gate.x - 1, 0, 2, gate.y - hole);
      ctx.fillRect(gate.x - 1, gate.y + hole + 44, 2, H);
    }

    let busy = false;
    const flying = [];
    for (const item of order) {
      const drift = still ? 0 : Math.sin(now / 1400 + item.phase) * 4;
      const hx = pile.x + item.u * pile.w;
      const hy = pile.y + item.v * pile.h + drift;
      // Requests lean away from the pointer.
      const px = hx - pointer.x;
      const py = hy - pointer.y;
      const near = Math.max(0, 1 - Math.hypot(px, py) / 120);
      item.dx += (Math.sign(px) * near * 34 - item.dx) * 0.12;
      item.dy += (Math.sign(py) * near * 24 - item.dy) * 0.12;
      const t = item.sent === null ? 0 : still ? 1 : Math.min(1, Math.max(0, (now - item.sent) / 1300));
      if (t < 1 && item.sent !== null) busy = true;
      const e = ease(t);
      const ax = hx + item.dx;
      const ay = hy + item.dy;
      const bx = grid.x + item.day * (cellW + gap) + cellW / 2;
      const by = grid.y + item.row * (cellH + gap) + cellH / 2;
      // Quadratic curve whose midpoint is the gate.
      const cx = 2 * gate.x - (ax + bx) / 2;
      const cy = 2 * gate.y - (ay + by) / 2;
      const m = 1 - e;
      const x = m * m * ax + 2 * m * e * cx + e * e * bx;
      const y = m * m * ay + 2 * m * e * cy + e * e * by;
      const through = e >= 0.5;
      const ink = through || ['#f4e9f7', '#cdb4da', '#ffffff'].includes(item.paper) ? NIGHT : '#ffffff';
      const args = [x, y, item.tilt * m, cellW, cellH, through ? PINK : item.paper, item.label, ink];
      if (t > 0) flying.push(args);
      else chip(...args);
    }
    flying.forEach((args) => chip(...args));
    return busy;
  }

  function loop(now) {
    frame = 0;
    draw(now);
    if (visible && !still) frame = requestAnimationFrame(loop);
  }
  function wake() {
    if (still) draw(performance.now());
    else if (!frame && visible) frame = requestAnimationFrame(loop);
  }
  const onMove = (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
  };
  const onLeave = () => {
    pointer.x = -999;
    pointer.y = -999;
  };
  const resize = new ResizeObserver(() => {
    layout();
    wake();
  });
  // Off screen, nothing is drawn.
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  layout();
  resize.observe(canvas);
  watch.observe(canvas);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  wake();

  return {
    approve(day) {
      const now = performance.now();
      items.filter((item) => item.day === day).forEach((item) => {
        item.sent = now + item.row * 80;
      });
      wake();
    },
    reset() {
      items.forEach((item) => {
        item.sent = null;
      });
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      visible = false;
      resize.disconnect();
      watch.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    },
  };
}

// The words around the scene, for each number of approved days.
export function sceneCopy(done) {
  if (done >= DAYS.length) return { button: 'Start again', status: 'Week planned. A person approved every step.' };
  return {
    button: `Approve ${DAYS[done]}`,
    status: done === 0 ? '40 requests waiting. Nothing moves without you.' : `${DAYS[done - 1]} is planned. ${40 - done * 8} requests waiting.`,
  };
}
