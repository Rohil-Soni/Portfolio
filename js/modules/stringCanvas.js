export function initStringCanvas() {
  const canvas = document.getElementById('string-canvas');
  const section = document.getElementById('stringSection');
  const cardsContainer = document.getElementById('cardsContainer');

  const state = {
    nodes: [],
    NUM_NODES: 80,
  };

  if (!canvas || !section || !cardsContainer) return state;

  const ctx = canvas.getContext('2d');
  if (!ctx) return state;

  const mouse = { x: -1000, y: -1000 };

  function resizeCanvas() {
    canvas.width = section.offsetWidth;
    canvas.height = section.offsetHeight;
  }

  function getCardPoints() {
    const cards = document.querySelectorAll('.card');
    const points = [];

    cards.forEach((card, i) => {
      const cardTop = card.offsetTop + cardsContainer.offsetTop;
      const cardLeft = card.offsetLeft + cardsContainer.offsetLeft;
      const cx = cardLeft + card.offsetWidth / 2;
      const cy = cardTop + card.offsetHeight / 2;

      let sx;
      if (i % 2 === 0) {
        sx = cardLeft + card.offsetWidth;
      } else {
        sx = cardLeft;
      }

      points.push({ x: sx, y: cy, cardX: cx, cardY: cardTop, i });
    });

    return points;
  }

  function initStringNodes() {
    const points = getCardPoints();
    if (points.length === 0) return;

    const startY = 100;
    const endY = canvas.height - 100;
    const centerX = canvas.width / 2;

    state.nodes = [];
    for (let i = 0; i < state.NUM_NODES; i += 1) {
      const t = i / (state.NUM_NODES - 1);
      state.nodes.push({
        x: centerX + Math.sin(t * Math.PI * 2) * 30,
        y: startY + t * (endY - startY),
        vx: 0,
        vy: 0,
        pinned: false,
      });
    }
  }

  function updateString() {
    if (state.nodes.length === 0) return;

    const gravity = 0.3;
    const damping = 0.97;
    const restLength =
      (state.nodes[state.nodes.length - 1].y - state.nodes[0].y) /
      (state.NUM_NODES - 1);

    for (const node of state.nodes) {
      if (!node.pinned) {
        node.vy += gravity;
        node.vx *= damping;
        node.vy *= damping;

        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80 && dist > 0) {
          const force = ((80 - dist) / 80) * 3;
          node.vx += (dx / dist) * force;
          node.vy += (dy / dist) * force;
        }
      }
    }

    for (let iter = 0; iter < 5; iter += 1) {
      for (let i = 0; i < state.nodes.length - 1; i += 1) {
        const a = state.nodes[i];
        const b = state.nodes[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const diff = (dist - restLength) / dist;
        const fx = dx * diff * 0.5;
        const fy = dy * diff * 0.5;

        if (!a.pinned) {
          a.x += fx;
          a.y += fy;
        }
        if (!b.pinned) {
          b.x -= fx;
          b.y -= fy;
        }
      }
    }

    for (const node of state.nodes) {
      if (!node.pinned) {
        node.x += node.vx;
        node.y += node.vy;
        const cx = canvas.width / 2;
        node.x = Math.max(cx - 200, Math.min(cx + 200, node.x));
      }
    }

    state.nodes[0].x = canvas.width / 2;
    state.nodes[0].y = 80;
    state.nodes[state.NUM_NODES - 1].x = canvas.width / 2;
    state.nodes[state.NUM_NODES - 1].y = canvas.height - 80;
  }

  function drawString() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (state.nodes.length < 2) return;

    const points = getCardPoints();

    points.forEach((pt, i) => {
      const nodeIdx = Math.floor(((i + 0.5) / 6) * state.NUM_NODES);
      const node = state.nodes[Math.min(nodeIdx, state.nodes.length - 1)];

      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.lineTo(pt.x, pt.y);
      const color =
        ['#00f5ff', '#ff2d78', '#a855f7', '#f59e0b', '#10b981', '#f97316'][i] ||
        '#00f5ff';
      ctx.strokeStyle = `${color}60`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 20;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    for (let pass = 0; pass < 3; pass += 1) {
      ctx.beginPath();
      ctx.moveTo(state.nodes[0].x, state.nodes[0].y);

      for (let i = 1; i < state.nodes.length - 2; i += 1) {
        const xc = (state.nodes[i].x + state.nodes[i + 1].x) / 2;
        const yc = (state.nodes[i].y + state.nodes[i + 1].y) / 2;
        ctx.quadraticCurveTo(state.nodes[i].x, state.nodes[i].y, xc, yc);
      }

      ctx.lineTo(
        state.nodes[state.nodes.length - 1].x,
        state.nodes[state.nodes.length - 1].y
      );

      if (pass === 0) {
        ctx.strokeStyle = 'rgba(0,245,255,0.05)';
        ctx.lineWidth = 20;
      } else if (pass === 1) {
        ctx.strokeStyle = 'rgba(0,245,255,0.15)';
        ctx.lineWidth = 6;
      } else {
        const grad = ctx.createLinearGradient(
          0,
          state.nodes[0].y,
          0,
          state.nodes[state.nodes.length - 1].y
        );
        grad.addColorStop(0, '#00f5ff');
        grad.addColorStop(0.3, '#a855f7');
        grad.addColorStop(0.6, '#ff2d78');
        grad.addColorStop(1, '#f97316');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
      }

      ctx.shadowColor = '#00f5ff';
      ctx.shadowBlur = pass === 2 ? 10 : 0;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    [state.nodes[0], state.nodes[state.nodes.length - 1]].forEach((node) => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#00f5ff';
      ctx.shadowColor = '#00f5ff';
      ctx.shadowBlur = 20;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(node.x, node.y, 12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0,245,255,0.3)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
  }

  function animateString() {
    updateString();
    drawString();
    requestAnimationFrame(animateString);
  }

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top + window.scrollY - section.offsetTop;
  });

  window.addEventListener('resize', () => {
    resizeCanvas();
    initStringNodes();
  });

  window.addEventListener('scroll', () => {
    if (state.nodes.length === 0) return;
    const mid = Math.floor(state.NUM_NODES / 2);
    state.nodes[mid].vx += (Math.random() - 0.5) * 2;
    state.nodes[mid].vy -= 1;
  });

  resizeCanvas();
  setTimeout(() => {
    initStringNodes();
    animateString();
  }, 300);

  return state;
}
