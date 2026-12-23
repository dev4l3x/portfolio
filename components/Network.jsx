import { useEffect, useRef } from "react";

const count = 154;
const radius = 207;

// Fibonacci sphere. Build the connections once in 3D so they stay attached.
const nodes = Array.from({ length: count }, (_, id) => {
  const z = 1 - (2 * id + 1) / count;
  const r = radius * Math.sqrt(1 - z * z);
  const angle = id * Math.PI * (3 - Math.sqrt(5));
  return {
    id, x: r * Math.cos(angle), y: r * Math.sin(angle), z: radius * z,
    hub: id % 9 === 0,
  };
});

const links = nodes.flatMap(a =>
  nodes.slice(a.id + 1).filter(b => {
    const distance = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    return distance < 75 || (a.hub && b.hub && distance < 250);
  }).map(b => [a.id, b.id])
);

function draw(ctx, angle, tilt, pointer) {
  ctx.clearRect(-250, -250, 500, 500);
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const up = Math.sin(tilt), forward = Math.cos(tilt);
  const points = nodes.map(node => {
    const x = node.x * cos + node.z * sin;
    const z = node.z * cos - node.x * sin;
    const y = node.y * forward - z * up;
    const depth = (1 + (z * forward + node.y * up) / radius) / 2;
    const distance = Math.hypot(x - pointer.x, y - pointer.y);
    const light = pointer.strength * Math.exp(-distance * distance / 5600);
    return { x, y, depth, light, hub: node.hub };
  });

  ctx.strokeStyle = "#519aff";
  for (const [i, j] of links) {
    const a = points[i], b = points[j];
    const light = Math.max(a.light, b.light);
    ctx.globalAlpha = .08 + .21 * (a.depth + b.depth) + .5 * light;
    ctx.lineWidth = .9 + light;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  for (const { x, y, depth, light, hub } of points) {
    if (hub || light > .01) {
      const size = 14 + light * 13;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, size);
      glow.addColorStop(0, "#278bff");
      glow.addColorStop(1, "#278bff00");
      ctx.globalAlpha = Math.min(1, (hub ? .3 + .4 * depth : 0) + light);
      ctx.fillStyle = glow;
      ctx.fillRect(x - size, y - size, size * 2, size * 2);
    }
    ctx.globalAlpha = .4 + .6 * depth;
    ctx.fillStyle = `rgb(${90 + light * 165}, ${165 + light * 90}, 255)`;
    ctx.beginPath();
    ctx.arc(x, y, (hub ? 3 : 1) + depth * 2 + light, 0, 2 * Math.PI);
    ctx.fill();
  }
}

export default function Network({ className }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, strength: 0 };
    let target = null;
    let angle = 0, tilt = 0, speed = .12;
    let frame, last, visible = false;

    function render(now) {
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      // Ease toward the cursor without stopping or reversing the spin.
      const ease = 1 - Math.exp(-6 * dt);
      const follow = reduced.matches ? 1 : 1 - Math.exp(-14 * dt);
      pointer.strength += ((target ? 1 : 0) - pointer.strength) * follow;
      if (target) {
        pointer.x += (target.x - pointer.x) * follow;
        pointer.y += (target.y - pointer.y) * follow;
      }
      if (!reduced.matches) {
        speed += ((target ? .3 + target.x * .0008 : .12) - speed) * ease;
        tilt += ((target ? -target.y * .0017 : 0) - tilt) * ease;
        angle += speed * dt;
      }
      draw(ctx, angle, tilt, pointer);
      if (visible && !reduced.matches) frame = requestAnimationFrame(render);
    }

    function restart() {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (visible) render(last);
    }

    function move(event) {
      const rect = el.getBoundingClientRect();
      target = {
        x: (event.clientX - rect.left) * 500 / rect.width - 250,
        y: (event.clientY - rect.top) * 500 / rect.height - 250,
      };
      if (reduced.matches) restart();
    }

    function leave() {
      target = null;
      if (reduced.matches) restart();
    }

    const resize = new ResizeObserver(() => {
      const size = Math.round(el.clientWidth * Math.min(devicePixelRatio, 2));
      el.width = el.height = size;
      ctx.setTransform(size / 500, 0, 0, size / 500, size / 2, size / 2);
      restart();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    resize.observe(el);
    observer.observe(el);
    reduced.addEventListener("change", restart);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", restart);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
    };
  }, []);

  return <canvas aria-hidden="true" ref={canvas} className={className} width="500" height="500" />;
}
