/* ==========================================================================
   BEM FAST UB 2027 — Kabinet Samasta Aksa
   Hero 3D GLB Centerpiece ("Samasta Aksa") + Spatial Photo Orbit Engine
   - OrbitImages algorithm adapted from Dominik Koch (https://x.com/dominikkoch)
   - Zero-dependency WebGL 3D GLB Renderer with offline/file:// fallback
   ========================================================================== */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ------------------------------------------------------------------------
     1. OrbitImages Path Generators & Spatial Engine (Vanilla JS Port)
     ------------------------------------------------------------------------ */
  const SAMPLES = 720;
  const FRONT_GROW = 0.3;
  const BACK_SHRINK = 0.45;
  const BACK_DIM = 0.55;
  const INTRO_SPREAD = 1.3;
  const INTRO_FADE = 0.45;
  const DRAG_THRESHOLD = 5;

  function generateEllipsePath(cx, cy, rx, ry) {
    return `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy}`;
  }

  function generateCirclePath(cx, cy, r) {
    return generateEllipsePath(cx, cy, r, r);
  }

  function generateSquarePath(cx, cy, size) {
    const h = size / 2;
    return `M ${cx - h} ${cy - h} L ${cx + h} ${cy - h} L ${cx + h} ${cy + h} L ${cx - h} ${cy + h} Z`;
  }

  function generateRectanglePath(cx, cy, w, h) {
    const hw = w / 2;
    const hh = h / 2;
    return `M ${cx - hw} ${cy - hh} L ${cx + hw} ${cy - hh} L ${cx + hw} ${cy + hh} L ${cx - hw} ${cy + hh} Z`;
  }

  function generateTrianglePath(cx, cy, size) {
    const height = (size * Math.sqrt(3)) / 2;
    const hs = size / 2;
    return `M ${cx} ${cy - height / 1.5} L ${cx + hs} ${cy + height / 3} L ${cx - hs} ${cy + height / 3} Z`;
  }

  function generateStarPath(cx, cy, outerR, innerR, points) {
    const step = Math.PI / points;
    let path = "";
    for (let i = 0; i < 2 * points; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = i * step - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      path += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
    }
    return path + " Z";
  }

  function generateHeartPath(cx, cy, size) {
    const s = size / 30;
    return `M ${cx} ${cy + 12 * s} C ${cx - 20 * s} ${cy - 5 * s}, ${cx - 12 * s} ${cy - 18 * s}, ${cx} ${cy - 8 * s} C ${cx + 12 * s} ${cy - 18 * s}, ${cx + 20 * s} ${cy - 5 * s}, ${cx} ${cy + 12 * s}`;
  }

  function generateInfinityPath(cx, cy, w, h) {
    const hw = w / 2;
    const hh = h / 2;
    return `M ${cx} ${cy} C ${cx + hw * 0.5} ${cy - hh}, ${cx + hw} ${cy - hh}, ${cx + hw} ${cy} C ${cx + hw} ${cy + hh}, ${cx + hw * 0.5} ${cy + hh}, ${cx} ${cy} C ${cx - hw * 0.5} ${cy + hh}, ${cx - hw} ${cy + hh}, ${cx - hw} ${cy} C ${cx - hw} ${cy - hh}, ${cx - hw * 0.5} ${cy - hh}, ${cx} ${cy}`;
  }

  function generateWavePath(cx, cy, w, amplitude, waves) {
    const pts = [];
    const segs = waves * 20;
    const hw = w / 2;
    for (let i = 0; i <= segs; i++) {
      const x = cx - hw + (w * i) / segs;
      const y = cy + Math.sin((i / segs) * waves * 2 * Math.PI) * amplitude;
      pts.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`);
    }
    for (let i = segs; i >= 0; i--) {
      const x = cx - hw + (w * i) / segs;
      const y = cy - Math.sin((i / segs) * waves * 2 * Math.PI) * amplitude;
      pts.push(`L ${x} ${y}`);
    }
    return pts.join(" ") + " Z";
  }

  function buildOrbitPathString(cfg) {
    const center = cfg.baseWidth / 2;
    switch (cfg.shape) {
      case "circle":
        return generateCirclePath(center, center, cfg.radius);
      case "ellipse":
        return generateEllipsePath(center, center, cfg.radiusX, cfg.radiusY);
      case "square":
        return generateSquarePath(center, center, cfg.radius * 2);
      case "rectangle":
        return generateRectanglePath(center, center, cfg.radiusX * 2, cfg.radiusY * 2);
      case "triangle":
        return generateTrianglePath(center, center, cfg.radius * 2);
      case "star":
        return generateStarPath(center, center, cfg.radius, cfg.radius * cfg.starInnerRatio, cfg.starPoints);
      case "heart":
        return generateHeartPath(center, center, cfg.radius * 2);
      case "infinity":
        return generateInfinityPath(center, center, cfg.radiusX * 2, cfg.radiusY * 2);
      case "wave":
        return generateWavePath(center, center, cfg.radiusX * 2, cfg.radiusY, 3);
      case "custom":
        return cfg.customPath || generateCirclePath(center, center, cfg.radius);
      default:
        return generateEllipsePath(center, center, cfg.radiusX, cfg.radiusY);
    }
  }

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const toCssLength = (value) => (typeof value === "number" ? `${value}px` : value);
  const wrapSigned = (value) => value - Math.round(value);

  const cubicBezier = (x1, y1, x2, y2) => {
    const sample = (a1, a2, t) => ((1 - 3 * a2 + 3 * a1) * t + (3 * a2 - 6 * a1)) * t * t + 3 * a1 * t;
    const slope = (a1, a2, t) => 3 * (1 - 3 * a2 + 3 * a1) * t * t + 2 * (3 * a2 - 6 * a1) * t + 3 * a1;
    return (x) => {
      if (x <= 0 || x >= 1) return x;
      let t = x;
      for (let i = 0; i < 8; i++) {
        const s = slope(x1, x2, t);
        if (Math.abs(s) < 1e-6) break;
        t = clamp(t - (sample(x1, x2, t) - x) / s, 0, 1);
      }
      return sample(y1, y2, t);
    };
  };

  const EASINGS = {
    linear: (t) => t,
    easeIn: cubicBezier(0.42, 0, 1, 1),
    easeOut: cubicBezier(0, 0, 0.58, 1),
    easeInOut: cubicBezier(0.42, 0, 0.58, 1)
  };

  const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

  function estimateAspect(cfg) {
    const wide =
      cfg.shape === "ellipse" || cfg.shape === "rectangle" || cfg.shape === "infinity" || cfg.shape === "wave";
    const w = (wide ? cfg.radiusX : cfg.radius) * 2 + cfg.itemSize * 1.6;
    const h = (wide ? cfg.radiusY : cfg.radius) * 2 + cfg.itemSize * 1.6;
    return w > 0 && h > 0 ? w / h : 1;
  }

  function escapeSafe(str) {
    if (window.SamastaUI && typeof window.SamastaUI.escapeHtml === "function") {
      return window.SamastaUI.escapeHtml(str);
    }
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createOrbitEngine(root, configRef, onAspectChange) {
    const query =
      typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    const st = {
      lut: null,
      length: 0,
      front: 0,
      yMid: 0,
      yHalf: 1,
      bbox: [0, 0, 1, 1],
      width: 0,
      height: 0,
      scale: 0,
      size: 0,
      items: [],
      strokes: [],
      lap: 0,
      manual: 0,
      glide: 0,
      speed: 1,
      drag: null,
      seek: null,
      hovered: false,
      hoverIndex: -1,
      activeIndex: 0,
      suppressUntil: 0,
      introStart: -1,
      introDone: !configRef.current.intro,
      visible: typeof IntersectionObserver === "undefined",
      reduced: Boolean(query && query.matches),
      raf: 0,
      last: 0,
      destroyed: false
    };
    st.speed = st.reduced || configRef.current.paused ? 0 : 1;

    const collect = () => {
      st.items = Array.from(root.querySelectorAll("[data-orbit-item]")).map((el) => ({
        el,
        t: "",
        o: "",
        z: ""
      }));
      st.strokes = Array.from(root.querySelectorAll("[data-orbit-stroke]"));
    };

    const build = () => {
      const cfg = configRef.current;
      const path = root.querySelector("[data-orbit-path]");
      let length = 0;
      try {
        length = path ? path.getTotalLength() : 0;
      } catch {
        length = 0;
      }
      if (!path || !length || !isFinite(length)) {
        st.lut = null;
        return;
      }
      const lut = new Float32Array(SAMPLES * 2);
      const angle = (cfg.rotation * Math.PI) / 180;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const origin = cfg.baseWidth / 2;
      let x0 = Infinity;
      let x1 = -Infinity;
      let y0 = Infinity;
      let y1 = -Infinity;
      let front = 0;
      for (let i = 0; i < SAMPLES; i++) {
        const point = path.getPointAtLength((i / SAMPLES) * length);
        const dx = point.x - origin;
        const dy = point.y - origin;
        const x = origin + dx * cos - dy * sin;
        const y = origin + dx * sin + dy * cos;
        lut[i * 2] = x;
        lut[i * 2 + 1] = y;
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
        if (y > lut[front * 2 + 1] + 1e-6) front = i;
      }
      st.lut = lut;
      st.length = length;
      st.front = front / SAMPLES;
      st.yMid = (y0 + y1) / 2;
      st.yHalf = Math.max(1e-3, (y1 - y0) / 2);
      const depth = clamp(cfg.depth, 0, 1);
      const margin = (cfg.itemSize / 2) * (1 + depth * FRONT_GROW) * Math.max(1, cfg.hoverScale) + 6;
      st.bbox = [x0 - margin, y0 - margin, x1 + margin, y1 + margin];
      onAspectChange((x1 - x0 + margin * 2) / (y1 - y0 + margin * 2));
    };

    const applyDash = (reveal) => {
      const cfg = configRef.current;
      const dash = cfg.pathDash > 0 && st.scale ? cfg.pathDash / st.scale : 0;
      for (const stroke of st.strokes) {
        if (reveal < 1 && !dash) {
          stroke.style.strokeDasharray = `${st.length} ${st.length}`;
          stroke.style.strokeDashoffset = String(st.length * (1 - reveal));
          stroke.style.opacity = "";
        } else {
          stroke.style.strokeDasharray = dash ? `${dash} ${dash * 1.6}` : "";
          stroke.style.strokeDashoffset = "";
          stroke.style.opacity = reveal < 1 ? String(reveal) : "";
        }
      }
    };

    const layout = () => {
      const cfg = configRef.current;
      st.width = root.clientWidth;
      st.height = root.clientHeight;
      if (!st.lut) return;
      const [bx0, by0, bx1, by1] = st.bbox;
      const scale = Math.min(st.width / (bx1 - bx0), st.height / (by1 - by0));
      st.scale = scale > 0 && isFinite(scale) ? scale : 0;
      st.size = cfg.itemSize * st.scale;
      for (const it of st.items) {
        it.el.style.width = `${st.size}px`;
        it.el.style.height = `${st.size}px`;
      }
      if (!st.scale) return;
      const vw = st.width / st.scale;
      const vh = st.height / st.scale;
      const cx = (bx0 + bx1) / 2;
      const cy = (by0 + by1) / 2;
      root.querySelectorAll("[data-orbit-svg]").forEach((svg) => {
        svg.setAttribute("viewBox", `${cx - vw / 2} ${cy - vh / 2} ${vw} ${vh}`);
      });
      const clip = root.querySelector("[data-orbit-clip]");
      if (clip) {
        clip.setAttribute("x", String(cx - vw));
        clip.setAttribute("y", String(st.yMid));
        clip.setAttribute("width", String(vw * 2));
        clip.setAttribute("height", String(vh * 2));
      }
      for (const stroke of st.strokes) {
        stroke.style.strokeWidth = String(cfg.pathWidth / st.scale);
      }
      applyDash(1);
    };

    const sample = (u) => {
      const f = (((u % 1) + 1) % 1) * SAMPLES;
      const i0 = Math.floor(f) % SAMPLES;
      const i1 = (i0 + 1) % SAMPLES;
      const t = f - Math.floor(f);
      const lut = st.lut;
      return [
        lut[i0 * 2] + (lut[i1 * 2] - lut[i0 * 2]) * t,
        lut[i0 * 2 + 1] + (lut[i1 * 2 + 1] - lut[i0 * 2 + 1]) * t
      ];
    };

    const heading = (u) => {
      const a = sample(u - 2 / SAMPLES);
      const b = sample(u + 2 / SAMPLES);
      return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    };

    const progress = () => {
      const cfg = configRef.current;
      const ease = EASINGS[cfg.easing] || EASINGS.linear;
      const whole = Math.floor(st.lap);
      return (whole + ease(st.lap - whole)) * (cfg.direction === "reverse" ? -1 : 1) + st.manual;
    };

    const offsetOf = (index, count) => {
      const cfg = configRef.current;
      if (cfg.fill) return index / Math.max(1, count);
      return (-index * cfg.itemSize * 1.3) / Math.max(1, st.length);
    };

    const write = (it, key, prop, value) => {
      if (it[key] !== value) {
        it[key] = value;
        it.el.style[prop] = value;
      }
    };

    const render = (now) => {
      const cfg = configRef.current;
      if (!st.lut || !st.scale) return;
      const p = progress();
      const count = st.items.length;
      const depth = clamp(cfg.depth, 0, 1);
      const [bx0, by0, bx1, by1] = st.bbox;
      const cx = (bx0 + bx1) / 2;
      const cy = (by0 + by1) / 2;
      const half = st.size / 2;
      const introRunning = st.introStart >= 0;
      const elapsed = introRunning ? (now - st.introStart) / 1000 : 0;
      const spread = introRunning ? easeOutQuint(clamp(elapsed / INTRO_SPREAD, 0, 1)) : 1;
      const appear = introRunning ? clamp(elapsed / INTRO_FADE, 0, 1) : 1;

      let frontmostIdx = -1;
      let frontmostD = -2;

      for (let i = 0; i < count; i++) {
        const it = st.items[i];
        let u = p + offsetOf(i, count);
        if (introRunning) u = st.front + wrapSigned(u - st.front) * spread;
        const [x, y] = sample(u);
        const d = clamp((y - st.yMid) / st.yHalf, -1, 1);
        if (d > frontmostD) {
          frontmostD = d;
          frontmostIdx = i;
        }
        const w = (d + 1) / 2;
        let scale = 1 + depth * (FRONT_GROW * w - BACK_SHRINK * (1 - w));
        let opacity = 1 - depth * BACK_DIM * (1 - w);
        if (introRunning) {
          scale *= 0.7 + 0.3 * appear;
          opacity *= appear * appear * (3 - 2 * appear);
        }
        const sx = (x - cx) * st.scale + st.width / 2 - half;
        const sy = (y - cy) * st.scale + st.height / 2 - half;
        const rot = cfg.alignToPath ? heading(u) : 0;
        let z = depth > 0 ? (d <= 0 ? 10 + Math.round((d + 1) * 80) : 110 + Math.round(d * 80)) : 1;
        if (i === st.hoverIndex) z += 200;
        write(
          it,
          "t",
          "transform",
          `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0px)${
            rot ? ` rotate(${rot.toFixed(2)}deg)` : ""
          } scale(${scale.toFixed(4)})`
        );
        write(it, "o", "opacity", opacity > 0.999 ? "" : opacity.toFixed(3));
        write(it, "z", "zIndex", String(z));
      }

      if (frontmostIdx >= 0 && frontmostIdx !== st.activeIndex && !st.seek) {
        st.activeIndex = frontmostIdx;
        if (typeof cfg.onFrontChange === "function") {
          cfg.onFrontChange(frontmostIdx, cfg.items[frontmostIdx]);
        }
      }

      if (introRunning) applyDash(easeOutQuint(clamp(elapsed / INTRO_SPREAD, 0, 1)));
    };

    const frame = (now) => {
      st.raf = 0;
      if (st.destroyed) return;
      const cfg = configRef.current;
      const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
      st.last = now;
      let busy = false;

      if (st.lut && st.scale && st.introStart === -1 && !st.introDone && st.visible) {
        if (cfg.intro && !st.reduced) {
          st.introStart = now;
        } else {
          st.introDone = true;
        }
        root.removeAttribute("data-intro");
      }
      if (st.introStart >= 0) {
        if ((now - st.introStart) / 1000 >= INTRO_SPREAD) {
          st.introStart = -2;
          st.introDone = true;
          applyDash(1);
        } else {
          busy = true;
        }
      }
      const want = cfg.paused || st.reduced ? 0 : st.hovered ? clamp(cfg.hoverSpeed, 0, 1) : 1;
      if (st.speed !== want) {
        st.speed += (want - st.speed) * (1 - Math.exp(-dt / 0.35));
        if (Math.abs(st.speed - want) < 0.002) st.speed = want;
        busy = true;
      }
      if (st.speed > 0 && cfg.duration > 0) {
        st.lap += (dt * st.speed) / cfg.duration;
        busy = true;
      }
      if (st.drag && st.drag.active) {
        busy = true;
      } else if (st.seek) {
        st.seek.t = Math.min(1, st.seek.t + dt / st.seek.dur);
        const e = st.seek.t < 0.5 ? 4 * Math.pow(st.seek.t, 3) : 1 - Math.pow(-2 * st.seek.t + 2, 3) / 2;
        st.manual = st.seek.from + st.seek.delta * e;
        if (st.seek.t >= 1) st.seek = null;
        busy = true;
      } else if (st.glide) {
        st.manual += st.glide * dt;
        st.glide *= Math.exp(-dt / 0.7);
        if (Math.abs(st.glide) < 0.0004) st.glide = 0;
        busy = true;
      }

      render(now);

      const whole = Math.floor(st.lap);
      if (whole) st.lap -= whole;
      if (!st.drag && !st.seek) st.manual -= Math.floor(st.manual);
      if (busy && st.visible && !st.destroyed) st.raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (st.raf || st.destroyed || !st.visible) return;
      st.last = 0;
      st.raf = requestAnimationFrame(frame);
    };

    const local = (e) => {
      const r = root.getBoundingClientRect();
      const k = root.offsetWidth ? r.width / root.offsetWidth || 1 : 1;
      return [(e.clientX - r.left) / k, (e.clientY - r.top) / k];
    };

    const dragRate = () => {
      if (!st.lut || !st.scale) return 0;
      const a = sample(st.front - 3 / SAMPLES);
      const b = sample(st.front + 3 / SAMPLES);
      const along = ((b[0] - a[0]) / (6 / SAMPLES)) * st.scale;
      const floor = st.length * st.scale * 0.35;
      return Math.abs(along) < floor ? Math.sign(along || 1) * floor : along;
    };

    const itemIndex = (target) => {
      const el = target instanceof Element ? target.closest("[data-orbit-item]") : null;
      return el && root.contains(el) ? Number(el.getAttribute("data-orbit-item")) : -1;
    };

    const bringToFront = (index) => {
      if (!st.lut || index < 0 || index >= st.items.length) return;
      const u = progress() + offsetOf(index, st.items.length);
      const delta = wrapSigned(st.front - u);
      st.glide = 0;
      st.activeIndex = index;
      st.seek = { from: st.manual, delta, t: 0, dur: 0.45 + Math.abs(delta) * 1.4 };
      wake();
    };

    const onEnter = () => {
      st.hovered = true;
      wake();
    };

    const onLeave = () => {
      st.hovered = false;
      st.hoverIndex = -1;
      wake();
    };

    const onOver = (e) => {
      const index = itemIndex(e.target);
      if (index !== st.hoverIndex) {
        st.hoverIndex = index;
        if (st.lut) render(performance.now());
      }
    };

    const onDown = (e) => {
      const cfg = configRef.current;
      if (!cfg.draggable || (e.pointerType === "mouse" && e.button !== 0)) return;
      if (e.target instanceof Element && e.target.closest("[data-orbit-center]")) return;
      const [x, y] = local(e);
      st.drag = { id: e.pointerId, x, y, active: false, samples: [], rate: dragRate(), anchor: 0, manual: 0 };
    };

    const onMove = (e) => {
      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      const [x, y] = local(e);
      const along = x - d.x;
      if (!d.active) {
        if (Math.abs(along) < DRAG_THRESHOLD) return;
        if (Math.abs(y - d.y) > Math.abs(along)) {
          st.drag = null;
          return;
        }
        d.active = true;
        d.anchor = along;
        d.manual = st.manual;
        st.seek = null;
        st.glide = 0;
        try {
          root.setPointerCapture(e.pointerId);
        } catch {
          // Ignore pointer capture errors
        }
        root.setAttribute("data-dragging", "");
      }
      if (d.rate) st.manual = d.manual + (along - d.anchor) / d.rate;
      const now = performance.now();
      d.samples.push([now, along]);
      while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
      wake();
    };

    const endDrag = (e, cancelled) => {
      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      st.drag = null;
      if (!d.active) return;
      root.removeAttribute("data-dragging");
      try {
        root.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors
      }
      const now = performance.now();
      st.suppressUntil = now + 400;
      const s = d.samples;
      if (!cancelled && s.length > 1 && d.rate) {
        const [t0, a0] = s[0];
        const [t1, a1] = s[s.length - 1];
        if (t1 > t0 && now - t1 < 80) {
          st.glide = clamp((((a1 - a0) / (t1 - t0)) * 1000) / d.rate, -3, 3);
        }
      }
      wake();
    };

    const onUp = (e) => endDrag(e, false);
    const onCancel = (e) => endDrag(e, true);

    const activate = (index) => {
      const cfg = configRef.current;
      if (index < 0 || index >= cfg.items.length) return;
      if (cfg.clickToFront) bringToFront(index);
      if (typeof cfg.onItemClick === "function") {
        cfg.onItemClick(index, cfg.items[index]);
      }
    };

    const onClick = (e) => {
      if (performance.now() < st.suppressUntil) {
        e.preventDefault();
        e.stopPropagation();
        st.suppressUntil = 0;
        return;
      }
      activate(itemIndex(e.target));
    };

    const onKey = (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const index = itemIndex(e.target);
      if (index < 0) return;
      e.preventDefault();
      activate(index);
    };

    const onFocus = (e) => {
      const index = itemIndex(e.target);
      if (
        index >= 0 &&
        configRef.current.clickToFront &&
        e.target instanceof Element &&
        e.target.matches(":focus-visible")
      ) {
        bringToFront(index);
      }
    };

    const onMotion = () => {
      st.reduced = Boolean(query && query.matches);
      wake();
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerover", onOver);
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onCancel);
    root.addEventListener("lostpointercapture", onCancel);
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    root.addEventListener("focusin", onFocus);
    if (query && query.addEventListener) query.addEventListener("change", onMotion);

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        layout();
        render(performance.now());
        wake();
      });
      resizeObserver.observe(root);
    }

    let intersection = null;
    if (typeof IntersectionObserver !== "undefined") {
      intersection = new IntersectionObserver(
        (entries) => {
          st.visible = entries[entries.length - 1].isIntersecting;
          if (st.visible) wake();
        },
        { threshold: 0.05 }
      );
      intersection.observe(root);
    }

    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", wake);

    const refresh = () => {
      collect();
      build();
      layout();
      render(performance.now());
      wake();
    };

    const destroy = () => {
      st.destroyed = true;
      if (st.raf) cancelAnimationFrame(st.raf);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onCancel);
      root.removeEventListener("lostpointercapture", onCancel);
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
      root.removeEventListener("focusin", onFocus);
      if (query && query.removeEventListener) query.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", wake);
      if (resizeObserver) resizeObserver.disconnect();
      if (intersection) intersection.disconnect();
    };

    return { refresh, wake, destroy, bringToFront };
  }

  function mountOrbitImages(hostEl, options) {
    if (!hostEl) return null;

    const defaults = {
      images: [],
      altPrefix: "Dokumentasi FAST UB",
      shape: "ellipse",
      customPath: "",
      baseWidth: 1400,
      radiusX: 590,
      radiusY: 190,
      radius: 300,
      starPoints: 5,
      starInnerRatio: 0.5,
      rotation: -8,
      duration: 42,
      itemSize: 96,
      direction: "normal",
      fill: true,
      width: "100%",
      height: "auto",
      className: "",
      showPath: true,
      pathColor: "rgba(147, 55, 53, 0.2)",
      pathWidth: 1.8,
      pathDash: 8,
      easing: "linear",
      paused: false,
      depth: 0.62,
      itemRadius: 18,
      shadow: 0.34,
      hoverScale: 1.1,
      hoverSpeed: 0.24,
      draggable: true,
      clickToFront: true,
      onItemClick: null,
      onFrontChange: null,
      alignToPath: false,
      intro: true,
      centerElement: null
    };

    const opts = Object.assign({}, defaults, options || {});
    const items = (opts.images || []).map((img, idx) =>
      typeof img === "string"
        ? { src: img, alt: `${opts.altPrefix} ${idx + 1}`, title: `${opts.altPrefix} ${idx + 1}`, tag: "FAST UB" }
        : {
            src: img.src,
            alt: img.alt || img.title || `${opts.altPrefix} ${idx + 1}`,
            title: img.title || img.alt || `${opts.altPrefix} ${idx + 1}`,
            tag: img.tag || "FAST UB",
            href: img.href || ""
          }
    );

    const responsiveGeometry = () => {
      const vw = window.innerWidth || 1280;
      if (vw <= 560) {
        return {
          radiusX: 465,
          radiusY: 238,
          itemSize: 124,
          rotation: -12,
          itemRadius: 22
        };
      }
      if (vw <= 860) {
        return {
          radiusX: 530,
          radiusY: 215,
          itemSize: 108,
          rotation: -13,
          itemRadius: 20
        };
      }
      return {
        radiusX: opts.radiusX,
        radiusY: opts.radiusY,
        itemSize: opts.itemSize,
        rotation: opts.rotation,
        itemRadius: opts.itemRadius
      };
    };

    const geo = responsiveGeometry();
    const configRef = {
      current: Object.assign({}, opts, geo, { items })
    };

    const interactive = Boolean(opts.onItemClick || opts.clickToFront);
    const layered = opts.depth > 0 && Boolean(opts.centerElement);
    const clipId = "samastaOrbitClip" + Math.random().toString(36).slice(2, 9);

    const root = document.createElement("div");
    root.className = `orbit-container ${opts.className}`.trim();
    root.style.width = toCssLength(opts.width);
    const autoHeight = opts.height === "auto" || opts.height === undefined;
    if (!autoHeight) {
      root.style.height = toCssLength(opts.height);
    } else {
      root.style.aspectRatio = String(estimateAspect(configRef.current));
    }
    const updateCssVars = (cfg) => {
      root.style.setProperty(
        "--orbit-radius",
        typeof cfg.itemRadius === "number"
          ? `${(cfg.itemRadius / Math.max(1, cfg.itemSize)) * 100}%`
          : String(cfg.itemRadius)
      );
      root.style.setProperty("--orbit-shadow", String(clamp(cfg.shadow, 0, 1)));
      root.style.setProperty("--orbit-hover-scale", String(cfg.hoverScale));
    };
    updateCssVars(configRef.current);

    if (!interactive) root.setAttribute("aria-hidden", "true");
    if (opts.intro) root.setAttribute("data-intro", "");
    if (opts.draggable) root.setAttribute("data-draggable", "");

    const makeSvgPath = (zIndex, visible, withClip) => {
      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("class", "orbit-path-svg");
      svg.setAttribute("data-orbit-svg", "");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("aria-hidden", "true");
      svg.style.zIndex = String(zIndex);
      if (!visible) svg.style.visibility = "hidden";

      const pathEl = document.createElementNS(SVG_NS, "path");
      if (!withClip) pathEl.setAttribute("data-orbit-path", "");
      pathEl.setAttribute("data-orbit-stroke", "");
      pathEl.setAttribute("fill", "none");
      pathEl.setAttribute("stroke", opts.pathColor);
      pathEl.setAttribute("stroke-linecap", "round");

      if (withClip) {
        const defs = document.createElementNS(SVG_NS, "defs");
        const cp = document.createElementNS(SVG_NS, "clipPath");
        cp.setAttribute("id", clipId);
        cp.setAttribute("clipPathUnits", "userSpaceOnUse");
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("data-orbit-clip", "");
        cp.appendChild(rect);
        defs.appendChild(cp);
        svg.appendChild(defs);

        const g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("clip-path", `url(#${clipId})`);
        g.appendChild(pathEl);
        svg.appendChild(g);
      } else {
        svg.appendChild(pathEl);
      }
      return { svg, pathEl };
    };

    const backSvg = makeSvgPath(0, opts.showPath, false);
    root.appendChild(backSvg.svg);

    let frontSvg = null;
    if (opts.showPath && layered) {
      frontSvg = makeSvgPath(105, true, true);
      root.appendChild(frontSvg.svg);
    }

    const syncPathGeometry = () => {
      const cfg = configRef.current;
      const d = buildOrbitPathString(cfg);
      const center = cfg.baseWidth / 2;
      const tf = `rotate(${cfg.rotation} ${center} ${center})`;
      backSvg.pathEl.setAttribute("d", d);
      backSvg.pathEl.setAttribute("transform", tf);
      if (frontSvg) {
        frontSvg.pathEl.setAttribute("d", d);
        frontSvg.pathEl.setAttribute("transform", tf);
      }
    };
    syncPathGeometry();

    items.forEach((item, index) => {
      const itemEl = document.createElement("div");
      itemEl.className = "orbit-item";
      itemEl.setAttribute("data-orbit-item", String(index));
      if (opts.clickToFront || interactive) {
        itemEl.setAttribute("data-clickable", "");
      }
      if (interactive) {
        itemEl.setAttribute("role", "button");
        itemEl.setAttribute("tabindex", "0");
        itemEl.setAttribute("aria-label", `${item.title} (${item.tag})`);
      }
      itemEl.innerHTML = `
        <div class="orbit-item-inner">
          <img src="${escapeSafe(item.src)}" alt="${escapeSafe(item.alt)}" draggable="false" decoding="async" class="orbit-image" />
          <span class="orbit-item-badge">${escapeSafe(item.tag)}</span>
        </div>
      `;
      root.appendChild(itemEl);
    });

    if (opts.centerElement) {
      const centerWrap = document.createElement("div");
      centerWrap.className = "orbit-center-content";
      centerWrap.setAttribute("data-orbit-center", "");
      centerWrap.appendChild(opts.centerElement);
      root.appendChild(centerWrap);
    }

    hostEl.innerHTML = "";
    hostEl.appendChild(root);

    const engine = createOrbitEngine(root, configRef, (measuredAspect) => {
      if (autoHeight && measuredAspect > 0 && isFinite(measuredAspect)) {
        root.style.aspectRatio = String(measuredAspect);
      }
    });

    engine.refresh();

    let lastBucket = "";
    const checkResponsive = () => {
      const vw = window.innerWidth || 1280;
      const bucket = vw <= 560 ? "sm" : vw <= 860 ? "md" : "lg";
      if (bucket !== lastBucket) {
        lastBucket = bucket;
        Object.assign(configRef.current, responsiveGeometry());
        updateCssVars(configRef.current);
        syncPathGeometry();
        engine.refresh();
      }
    };
    lastBucket = (window.innerWidth || 1280) <= 560 ? "sm" : (window.innerWidth || 1280) <= 860 ? "md" : "lg";
    window.addEventListener("resize", checkResponsive);

    return {
      root,
      bringToFront: engine.bringToFront,
      refresh: engine.refresh,
      destroy: () => {
        window.removeEventListener("resize", checkResponsive);
        engine.destroy();
      }
    };
  }

  /* ------------------------------------------------------------------------
     2. Zero-Dependency WebGL 3D GLB Renderer for "Samasta Aksa" Wordmark
     ------------------------------------------------------------------------ */
  function base64ToArrayBuffer(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes.buffer;
  }

  function loadGlbBuffer(url) {
    return fetch(url)
      .then((resp) => {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.arrayBuffer();
      })
      .catch(() => {
        if (window.SAMASTA_GLB_BASE64) {
          return base64ToArrayBuffer(window.SAMASTA_GLB_BASE64);
        }
        return new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "assets/js/samasta-model-data.js";
          script.onload = () => {
            if (window.SAMASTA_GLB_BASE64) {
              resolve(base64ToArrayBuffer(window.SAMASTA_GLB_BASE64));
            } else {
              reject(new Error("Missing GLB base64 payload"));
            }
          };
          script.onerror = () => reject(new Error("Failed to load GLB offline fallback"));
          document.head.appendChild(script);
        });
      });
  }

  function parseGlb(arrayBuffer) {
    const view = new DataView(arrayBuffer);
    const magic = view.getUint32(0, true);
    const version = view.getUint32(4, true);
    if (magic !== 0x46546c67 || version !== 2) {
      throw new Error("Invalid glTF 2.0 binary header");
    }

    const chunk0Len = view.getUint32(12, true);
    const jsonBytes = new Uint8Array(arrayBuffer, 20, chunk0Len);
    const gltf = JSON.parse(new TextDecoder("utf-8").decode(jsonBytes));

    const chunk1Offset = 20 + chunk0Len;
    const binByteOffset = chunk1Offset + 8;

    const getAccessorData = (accIdx) => {
      const acc = gltf.accessors[accIdx];
      const bv = gltf.bufferViews[acc.bufferView];
      const offset = binByteOffset + (bv.byteOffset || 0) + (acc.byteOffset || 0);
      const comps = acc.type === "VEC3" ? 3 : acc.type === "VEC2" ? 2 : acc.type === "VEC4" ? 4 : 1;
      const total = acc.count * comps;

      if (acc.componentType === 5126) {
        return new Float32Array(arrayBuffer, offset, total);
      }
      if (acc.componentType === 5125) {
        const u32 = new Uint32Array(arrayBuffer, offset, total);
        const u16 = new Uint16Array(total);
        for (let i = 0; i < total; i++) u16[i] = u32[i];
        return u16;
      }
      if (acc.componentType === 5123) {
        return new Uint16Array(arrayBuffer, offset, total);
      }
      throw new Error("Unsupported componentType: " + acc.componentType);
    };

    const gMin = [Infinity, Infinity, Infinity];
    const gMax = [-Infinity, -Infinity, -Infinity];
    const meshes = [];

    (gltf.meshes || []).forEach((mesh, meshIdx) => {
      (mesh.primitives || []).forEach((prim) => {
        const positions = getAccessorData(prim.attributes.POSITION);
        const normals = getAccessorData(prim.attributes.NORMAL);
        const indices = getAccessorData(prim.indices);

        let mMinX = Infinity,
          mMinY = Infinity,
          mMinZ = Infinity;
        let mMaxX = -Infinity,
          mMaxY = -Infinity,
          mMaxZ = -Infinity;

        for (let i = 0; i < positions.length; i += 3) {
          const x = positions[i];
          const y = positions[i + 1];
          const z = positions[i + 2];
          if (x < mMinX) mMinX = x;
          if (y < mMinY) mMinY = y;
          if (z < mMinZ) mMinZ = z;
          if (x > mMaxX) mMaxX = x;
          if (y > mMaxY) mMaxY = y;
          if (z > mMaxZ) mMaxZ = z;
        }

        gMin[0] = Math.min(gMin[0], mMinX);
        gMin[1] = Math.min(gMin[1], mMinY);
        gMin[2] = Math.min(gMin[2], mMinZ);
        gMax[0] = Math.max(gMax[0], mMaxX);
        gMax[1] = Math.max(gMax[1], mMaxY);
        gMax[2] = Math.max(gMax[2], mMaxZ);

        meshes.push({
          name: mesh.name || "letter_" + meshIdx,
          order: meshIdx,
          positions,
          normals,
          indices,
          centroid: [(mMinX + mMaxX) / 2, (mMinY + mMaxY) / 2, (mMinZ + mMaxZ) / 2]
        });
      });
    });

    return {
      meshes,
      min: gMin,
      max: gMax,
      center: [(gMin[0] + gMax[0]) / 2, (gMin[1] + gMax[1]) / 2, (gMin[2] + gMax[2]) / 2],
      size: [gMax[0] - gMin[0], gMax[1] - gMin[1], gMax[2] - gMin[2]]
    };
  }

  /* Minimal 4x4 Column-Major Matrix Helpers for WebGL */
  function mat4Perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect,
      0,
      0,
      0,
      0,
      f,
      0,
      0,
      0,
      0,
      (far + near) * nf,
      -1,
      0,
      0,
      2 * far * near * nf,
      0
    ]);
  }

  function mat4Compose(tx, ty, tz, rx, ry, sx, sy, sz, ox, oy, oz) {
    const cx = Math.cos(rx),
      sxn = Math.sin(rx);
    const cy = Math.cos(ry),
      syn = Math.sin(ry);

    // R = Ry * Rx
    const r00 = cy;
    const r01 = syn * sxn;
    const r02 = syn * cx;
    const r10 = 0;
    const r11 = cx;
    const r12 = -sxn;
    const r20 = -syn;
    const r21 = cy * sxn;
    const r22 = cy * cx;

    const m00 = r00 * sx,
      m01 = r01 * sy,
      m02 = r02 * sz;
    const m10 = r10 * sx,
      m11 = r11 * sy,
      m12 = r12 * sz;
    const m20 = r20 * sx,
      m21 = r21 * sy,
      m22 = r22 * sz;

    const px = m00 * ox + m01 * oy + m02 * oz + tx;
    const py = m10 * ox + m11 * oy + m12 * oz + ty;
    const pz = m20 * ox + m21 * oy + m22 * oz + tz;

    return new Float32Array([m00, m10, m20, 0, m01, m11, m21, 0, m02, m12, m22, 0, px, py, pz, 1]);
  }

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const info = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error("WebGL shader error: " + info);
    }
    return sh;
  }

  function mountSamastaGlbViewer(canvas, fallbackEl, modelUrl, stageEl) {
    if (!canvas) return null;

    const gl =
      canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false }) ||
      canvas.getContext("experimental-webgl", { alpha: true, antialias: true });

    if (!gl) {
      canvas.hidden = true;
      if (fallbackEl) fallbackEl.hidden = false;
      return null;
    }

    const vsSource = `
      attribute vec3 aPosition;
      attribute vec3 aNormal;

      uniform mat4 uProjection;
      uniform mat4 uModelView;
      uniform vec3 uLetterOffset;
      uniform float uLetterScale;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalNormal;
      varying vec3 vLocalPos;

      void main() {
        vec3 scaledPos = aPosition * vec3(uLetterScale, uLetterScale, uLetterScale) + uLetterOffset;
        vec4 mvPos = uModelView * vec4(scaledPos, 1.0);
        vWorldPos = mvPos.xyz;
        vec3 invScaleNorm = vec3(aNormal.x, aNormal.y, aNormal.z / (2.05 * 2.05));
        vWorldNormal = normalize(mat3(uModelView[0].xyz, uModelView[1].xyz, uModelView[2].xyz) * invScaleNorm);
        vLocalNormal = normalize(aNormal);
        vLocalPos = aPosition;
        gl_Position = uProjection * mvPos;
      }
    `;

    const fsSource = `
      precision highp float;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalNormal;
      varying vec3 vLocalPos;

      uniform float uOpacity;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(-vWorldPos);

        // Distinguish front/back letter face vs 3D extruded bevel walls
        float faceMask = smoothstep(0.42, 0.82, abs(vLocalNormal.z));

        // Official Stitch Palette:
        // Crimson Face (#892624 -> #9E3735), Deep Maroon-Bronze Bevel (#5A1817), Gold Rim (#E2CB62), Navy Bounce (#2F3C84)
        // Official wordmark maroon (#731B22) face, deeper maroon extrusion
        float gradY = clamp((vLocalPos.y + 0.42) / 0.84, 0.0, 1.0);
        vec3 crimsonTop = vec3(0.50, 0.13, 0.15);
        vec3 crimsonBot = vec3(0.42, 0.10, 0.12);
        vec3 faceBase = mix(crimsonBot, crimsonTop, gradY);
        vec3 sideBase = vec3(0.26, 0.06, 0.07);
        vec3 baseColor = mix(sideBase, faceBase, faceMask);

        // 3-Point Studio Lighting
        vec3 L1 = normalize(vec3(-0.42, 0.68, 0.88));
        vec3 L2 = normalize(vec3(0.78, 0.28, 0.42));
        vec3 L3 = normalize(vec3(0.0, -0.85, 0.35));

        float diff1 = max(dot(N, L1), 0.0);
        float diff2 = max(dot(N, L2), 0.0);
        float bounceNavy = max(dot(N, L3), 0.0);

        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);
        float specFace = pow(max(dot(N, H1), 0.0), 38.0) * 0.34;
        float specSide = pow(max(dot(N, H2), 0.0), 54.0) * 0.62;
        float spec = mix(specSide, specFace, faceMask);

        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

        vec3 ambient = baseColor * 0.56;
        vec3 keyLight = baseColor * diff1 * 0.68 + vec3(1.0, 0.96, 0.88) * spec * faceMask;
        vec3 goldSpec = vec3(0.83, 0.75, 0.32) * (spec * (1.0 - faceMask) * 0.55 + diff2 * (1.0 - faceMask) * 0.12);
        vec3 goldRim = vec3(0.83, 0.75, 0.32) * fresnel * mix(0.18, 0.05, faceMask);
        vec3 navyFill = vec3(0.184, 0.235, 0.518) * bounceNavy * 0.14;

        vec3 color = ambient + keyLight + goldSpec + goldRim + navyFill;
        color = clamp(color, 0.0, 1.0);

        gl_FragColor = vec4(color, uOpacity);
      }
    `;

    let program = null;
    try {
      const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
      program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program));
      }
    } catch {
      canvas.hidden = true;
      if (fallbackEl) fallbackEl.hidden = false;
      return null;
    }

    const attribs = {
      pos: gl.getAttribLocation(program, "aPosition"),
      norm: gl.getAttribLocation(program, "aNormal")
    };
    const uniforms = {
      proj: gl.getUniformLocation(program, "uProjection"),
      mv: gl.getUniformLocation(program, "uModelView"),
      letterOffset: gl.getUniformLocation(program, "uLetterOffset"),
      letterScale: gl.getUniformLocation(program, "uLetterScale"),
      opacity: gl.getUniformLocation(program, "uOpacity")
    };

    const query =
      typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    const state = {
      gpuMeshes: [],
      bounds: null,
      destroyed: false,
      visible: true,
      reduced: Boolean(query && query.matches),
      raf: 0,
      introStart: 0,
      pointerX: 0,
      pointerY: 0,
      curYaw: 0,
      curPitch: 0,
      dragYaw: 0,
      dragPitch: 0,
      dragging: null,
      lastTime: 0
    };

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const draw = (now) => {
      state.raf = 0;
      if (state.destroyed || !state.bounds || !state.gpuMeshes.length) return;

      syncSize();
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h) return;

      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const dt = state.lastTime ? Math.min(0.1, (now - state.lastTime) / 1000) : 0.016;
      state.lastTime = now;

      const aspect = w / h;
      const fov = (27 * Math.PI) / 180;
      const tanHalf = Math.tan(fov / 2);
      const halfH = (state.bounds.size[1] * 1.24) / 2;
      const halfW = (state.bounds.size[0] * 1.16) / 2;
      const camDist = Math.max(halfH / tanHalf, halfW / (tanHalf * aspect));

      const proj = mat4Perspective(fov, aspect, 0.1, 20.0);

      const t = now * 0.001;
      const idleYaw = state.reduced ? 0 : Math.sin(t * 0.6) * 0.09;
      const idlePitch = state.reduced ? 0 : Math.cos(t * 0.5) * 0.04;

      const targetYaw = clamp(idleYaw + state.pointerX * 0.12 + state.dragYaw, -0.6, 0.6);
      const targetPitch = clamp(idlePitch - state.pointerY * 0.08 + state.dragPitch, -0.4, 0.4);

      const lerp = 1 - Math.exp(-dt / 0.14);
      state.curYaw += (targetYaw - state.curYaw) * lerp;
      state.curPitch += (targetPitch - state.curPitch) * lerp;

      if (!state.dragging && (Math.abs(state.dragYaw) > 0.0005 || Math.abs(state.dragPitch) > 0.0005)) {
        state.dragYaw *= Math.exp(-dt / 0.9);
        state.dragPitch *= Math.exp(-dt / 0.9);
      }

      const [cx, cy, cz] = state.bounds.center;
      const extrudeScaleZ = 2.05;
      const mv = mat4Compose(
        0,
        0,
        -camDist,
        state.curPitch,
        state.curYaw,
        1,
        1,
        extrudeScaleZ,
        -cx,
        -cy,
        -cz
      );

      gl.useProgram(program);
      gl.uniformMatrix4fv(uniforms.proj, false, proj);
      gl.uniformMatrix4fv(uniforms.mv, false, mv);

      const introElapsed = state.introStart ? (now - state.introStart) / 1000 : 2;
      let introBusy = false;

      for (let i = 0; i < state.gpuMeshes.length; i++) {
        const gm = state.gpuMeshes[i];
        let prog = 1;
        if (!state.reduced) {
          const delay = i * 0.042;
          prog = clamp((introElapsed - delay) / 0.72, 0, 1);
          if (prog < 1) introBusy = true;
        }
        const eased = easeOutQuint(prog);
        const zLift = (1 - eased) * -0.26;
        const yLift = (1 - eased) * -0.09;
        const scale = 0.82 + 0.18 * eased;
        const alpha = clamp(prog * 1.35, 0, 1);

        gl.uniform3f(uniforms.letterOffset, 0, yLift, zLift);
        gl.uniform1f(uniforms.letterScale, scale);
        gl.uniform1f(uniforms.opacity, alpha);

        gl.bindBuffer(gl.ARRAY_BUFFER, gm.posBuf);
        gl.enableVertexAttribArray(attribs.pos);
        gl.vertexAttribPointer(attribs.pos, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, gm.normBuf);
        gl.enableVertexAttribArray(attribs.norm);
        gl.vertexAttribPointer(attribs.norm, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gm.idxBuf);
        gl.drawElements(gl.TRIANGLES, gm.count, gl.UNSIGNED_SHORT, 0);
      }

      const stillSettling =
        Math.abs(targetYaw - state.curYaw) > 0.0015 || Math.abs(targetPitch - state.curPitch) > 0.0015;

      if (state.visible && (!state.reduced || introBusy || stillSettling || state.dragging)) {
        state.raf = requestAnimationFrame(draw);
      }
    };

    const wake = () => {
      if (!state.raf && !state.destroyed && state.visible && state.gpuMeshes.length) {
        state.lastTime = 0;
        state.raf = requestAnimationFrame(draw);
      }
    };

    const listenTarget = stageEl || canvas;
    const onStageMove = (e) => {
      const r = listenTarget.getBoundingClientRect();
      if (!r.width || !r.height) return;
      state.pointerX = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      state.pointerY = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      wake();
    };
    const onStageLeave = () => {
      state.pointerX = 0;
      state.pointerY = 0;
      wake();
    };

    const onCanvasDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      state.dragging = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        yaw0: state.dragYaw,
        pitch0: state.dragPitch
      };
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture error
      }
      wake();
    };

    const onCanvasMove = (e) => {
      if (!state.dragging || state.dragging.id !== e.pointerId) return;
      const dx = e.clientX - state.dragging.x;
      const dy = e.clientY - state.dragging.y;
      state.dragYaw = clamp(state.dragging.yaw0 + dx * 0.0055, -0.55, 0.55);
      state.dragPitch = clamp(state.dragging.pitch0 + dy * 0.0045, -0.35, 0.35);
      wake();
    };

    const onCanvasUp = (e) => {
      if (!state.dragging || state.dragging.id !== e.pointerId) return;
      state.dragging = null;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release error
      }
      wake();
    };

    listenTarget.addEventListener("pointermove", onStageMove);
    listenTarget.addEventListener("pointerleave", onStageLeave);
    canvas.addEventListener("pointerdown", onCanvasDown);
    canvas.addEventListener("pointermove", onCanvasMove);
    canvas.addEventListener("pointerup", onCanvasUp);
    canvas.addEventListener("pointercancel", onCanvasUp);

    let io = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          state.visible = entries[entries.length - 1].isIntersecting;
          if (state.visible) wake();
        },
        { threshold: 0.05 }
      );
      io.observe(canvas);
    }

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => wake());
      ro.observe(canvas);
    }

    loadGlbBuffer(modelUrl)
      .then((buffer) => {
        if (state.destroyed) return;
        const parsed = parseGlb(buffer);
        state.bounds = parsed;
        state.gpuMeshes = parsed.meshes.map((m) => {
          const posBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
          gl.bufferData(gl.ARRAY_BUFFER, m.positions, gl.STATIC_DRAW);

          const normBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
          gl.bufferData(gl.ARRAY_BUFFER, m.normals, gl.STATIC_DRAW);

          const idxBuf = gl.createBuffer();
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.indices, gl.STATIC_DRAW);

          return {
            name: m.name,
            posBuf,
            normBuf,
            idxBuf,
            count: m.indices.length
          };
        });

        if (fallbackEl) fallbackEl.hidden = true;
        canvas.classList.add("is-ready");
        state.introStart = performance.now();
        wake();
      })
      .catch(() => {
        canvas.hidden = true;
        if (fallbackEl) fallbackEl.hidden = false;
      });

    return {
      wake,
      destroy: () => {
        state.destroyed = true;
        if (state.raf) cancelAnimationFrame(state.raf);
        listenTarget.removeEventListener("pointermove", onStageMove);
        listenTarget.removeEventListener("pointerleave", onStageLeave);
        canvas.removeEventListener("pointerdown", onCanvasDown);
        canvas.removeEventListener("pointermove", onCanvasMove);
        canvas.removeEventListener("pointerup", onCanvasUp);
        canvas.removeEventListener("pointercancel", onCanvasUp);
        if (io) io.disconnect();
        if (ro) ro.disconnect();
      }
    };
  }

  /* ------------------------------------------------------------------------
     3. Bootstrap Hero 3D Wordmark + Photo Orbit Stage on Beranda
     ------------------------------------------------------------------------ */
  let activeOrbitInstance = null;
  let activeGlbInstance = null;

  function initSamastaHeroOrbit() {
    const stageHost = document.getElementById("hero-orbit-stage");
    if (!stageHost || !window.SAMASTA_DATA) return;

    if (activeOrbitInstance) {
      activeOrbitInstance.destroy();
      activeOrbitInstance = null;
    }
    if (activeGlbInstance) {
      activeGlbInstance.destroy();
      activeGlbInstance = null;
    }

    const D = window.SAMASTA_DATA;
    const orbitCfg = D.heroOrbit || {};
    const photos = Array.isArray(orbitCfg.images) && orbitCfg.images.length ? orbitCfg.images : [];
    const modelUrl = orbitCfg.modelPath || "assets/models/samasta-aksa.glb";
    const wordmarkFallback = (D.meta && D.meta.wordmarkPath) || "assets/img/wordmark-samasta-aksa.png";

    const captionTagEl = document.getElementById("hero-orbit-caption-tag");
    const captionTitleEl = document.getElementById("hero-orbit-caption-title");
    const captionLinkEl = document.getElementById("hero-orbit-caption-link");

    const updateSpotlightCaption = (item) => {
      if (!item) return;
      if (captionTagEl) captionTagEl.textContent = item.tag || "FAST UB";
      if (captionTitleEl) captionTitleEl.textContent = item.title || item.alt || "";
      if (captionLinkEl) {
        if (item.href) {
          captionLinkEl.setAttribute("href", item.href);
          captionLinkEl.hidden = false;
        } else {
          captionLinkEl.hidden = true;
        }
      }
    };

    if (photos[0]) updateSpotlightCaption(photos[0]);

    // Build Centerpiece 3D Sculpture Element ("KABINET" + 3D GLB "Samasta Aksa")
    const centerEl = document.createElement("div");
    centerEl.className = "hero-3d-centerpiece";
    centerEl.innerHTML = `
      <span class="hero-3d-kicker">${escapeSafe(orbitCfg.kicker || "KABINET")}</span>
      <div class="hero-3d-canvas-wrap">
        <canvas
          class="hero-glb-canvas"
          aria-label="Model 3D Kabinet Samasta Aksa — Geser untuk memutar sudut pandang"
          role="img"
        ></canvas>
        <img
          class="hero-wordmark-fallback"
          src="${escapeSafe(wordmarkFallback)}"
          alt="Samasta Aksa"
        />
      </div>
    `;

    const canvas = centerEl.querySelector(".hero-glb-canvas");
    const fallbackImg = centerEl.querySelector(".hero-wordmark-fallback");

    activeOrbitInstance = mountOrbitImages(stageHost, {
      images: photos,
      altPrefix: "Dokumentasi BEM FAST UB",
      shape: orbitCfg.shape || "ellipse",
      baseWidth: 1400,
      radiusX: Number(orbitCfg.radiusX) || 585,
      radiusY: Number(orbitCfg.radiusY) || 190,
      rotation: typeof orbitCfg.rotation === "number" ? orbitCfg.rotation : -15,
      height: stageHost.closest(".stitch-hero-stage--full") && window.innerWidth > 768 ? "100%" : "auto",
      duration: Number(orbitCfg.duration) || 40,
      itemSize: Number(orbitCfg.itemSize) || 98,
      direction: orbitCfg.direction || "normal",
      fill: true,
      showPath: orbitCfg.showPath !== false,
      pathColor: "rgba(147, 55, 53, 0.2)",
      pathWidth: 1.75,
      pathDash: 8,
      depth: typeof orbitCfg.depth === "number" ? orbitCfg.depth : 0.62,
      itemRadius: 18,
      shadow: 0.34,
      hoverScale: 1.1,
      hoverSpeed: 0.25,
      draggable: true,
      clickToFront: true,
      intro: true,
      centerElement: centerEl,
      onItemClick: (_index, item) => {
        updateSpotlightCaption(item);
      },
      onFrontChange: (_index, item) => {
        updateSpotlightCaption(item);
      }
    });

    const heroCard = stageHost.closest(".hero-centerpiece-card") || stageHost;
    activeGlbInstance = mountSamastaGlbViewer(canvas, fallbackImg, modelUrl, heroCard);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSamastaHeroOrbit);
  } else {
    initSamastaHeroOrbit();
  }

  window.addEventListener("samasta:content-synced", initSamastaHeroOrbit);
})();
