import { useEffect, useRef, useState } from 'react';

// Decorative full-bleed WebGL backdrop for the hero: a warped grid plus a
// soft blue nebula that follows the cursor. Deliberately vanilla WebGL1 with
// a tiny program — no Three.js weight — and only mounted on fine-pointer
// desktop viewports without reduced-motion. Everywhere else the CSS poster
// gradient behind the text carries the same composition statically.

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;
varying vec2 vUv;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime;

// Cheap 2D value noise (two octaves is plenty for a backdrop).
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  vec2 m = vec2((uMouse.x - 0.5) * aspect, uMouse.y - 0.5);

  // Slow drifting warp + a pull toward the cursor.
  float warp = noise(p * 2.4 + vec2(uTime * 0.035, -uTime * 0.021)) - 0.5;
  float md = length(p - m);
  warp += 0.32 * exp(-md * 3.2) * sin(uTime * 0.9 + md * 7.0);

  // Grid lines, brighter near the cursor and along the warp ridges.
  vec2 gp = p * 9.0 + warp * 1.6;
  vec2 g = abs(fract(gp) - 0.5);
  float line = smoothstep(0.46, 0.5, max(g.x, g.y));
  float near = exp(-md * 2.1);

  // Nebula tint + a static halo top-right so the frame reads without a mouse.
  float neb = noise(p * 3.0 - vec2(uTime * 0.015, 0.0));
  float halo = exp(-length(p - vec2(0.62, 0.34)) * 1.9);

  vec3 base = mix(vec3(0.039, 0.059, 0.118), vec3(0.063, 0.106, 0.220), uv.y);
  vec3 accent = vec3(0.145, 0.388, 0.922);
  vec3 col = base;
  col += accent * (neb * 0.10 + halo * 0.20 + near * 0.28);
  col += accent * line * (0.12 + near * 0.70);

  // Fade to the page background at the edges so the canvas never shows a seam.
  float edge = smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.84, uv.x)
             * smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.86, uv.y);
  col = mix(vec3(0.039, 0.059, 0.118), col, clamp(edge * 1.35, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export default function ShaderHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Gate: desktop fine-pointer only, no reduced-motion — checked once on mount.
  useEffect(() => {
    const fine = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return;
    // Defer past first paint so the hero text/loader never wait on WebGL.
    const ric = window.requestIdleCallback?.bind(window);
    const id = ric
      ? ric(() => setEnabled(true), { timeout: 800 })
      : window.setTimeout(() => setEnabled(true), 300);
    return () => {
      if (ric) window.cancelIdleCallback?.(id as number);
      else window.clearTimeout(id as number);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false }) as WebGLRenderingContext | null;
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width * DPR));
      const h = Math.max(1, Math.round(r.height * DPR));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Smoothed cursor in UV space, targets the hero area.
    let tx = 0.72;
    let ty = 0.68;
    let mx = tx;
    let my = ty;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      tx = (e.clientX - r.left) / r.width;
      ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let running = false;
    let visible = true;
    const start = performance.now();
    const frame = (now: number) => {
      if (!running) return;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (!running && visible && !document.hidden) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    play();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) play();
        else stop();
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : play());
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [enabled]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Static poster composition — always present, carries mobile/reduced-motion. */}
      <div className="hero-poster absolute inset-0" />
      {enabled && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />}
    </div>
  );
}
