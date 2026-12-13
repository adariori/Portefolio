import { useEffect, useRef, useState } from 'react';
import { useScroll, useSpring, useVelocity } from 'motion/react';

// One persistent full-screen WebGL world behind the whole page — the single
// element that survives every section seam. Scroll is the playhead: a damped
// progress layer drives the world's energy per chapter (calm at the hero and
// contact, excited mid-page), scroll velocity excites the waves while the
// visitor flicks, and the pointer pushes a local distortion field.
//
// Quality is adaptive, never story: render scale steps down when frame time
// sags (common on mid-range phones) and back up when it recovers. Reduced
// motion or no WebGL falls back to the static CSS poster with identical
// composition. Vanilla WebGL1, one tiny program, no dependencies.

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
uniform float uScroll;
uniform float uVel;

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

  // Chapter energy: calm at both ends of the page, alive in the middle.
  float chapter = sin(clamp(uScroll, 0.0, 1.0) * 3.14159);
  float energy = 0.45 + chapter * 0.75 + clamp(abs(uVel), 0.0, 1.0) * 0.9;

  // Domain-warped waves: two noise octaves drift, a traveling swell crosses
  // the frame, and the pointer dents the field locally.
  float t = uTime;
  float md = length(p - m);
  float warp = noise(p * 2.2 + vec2(t * 0.030, -t * 0.018)) - 0.5;
  warp += (noise(p * 4.6 - vec2(t * 0.012, t * 0.026)) - 0.5) * 0.55;
  warp += 0.38 * exp(-md * 3.0) * sin(t * 1.1 + md * 7.0);
  float swell = sin(p.y * 11.0 - t * 1.35 + warp * 9.0 + uScroll * 6.2831) * 0.5 + 0.5;

  // Grid lines ride the warp; they brighten with energy and near the pointer.
  vec2 gp = p * 8.0 + warp * (1.2 + energy * 0.9);
  vec2 g = abs(fract(gp) - 0.5);
  float line = smoothstep(0.45, 0.5, max(g.x, g.y));
  float near = exp(-md * 2.0);

  float neb = noise(p * 2.6 - vec2(t * 0.013, 0.0) + uScroll * 2.0);
  float halo = exp(-length(p - vec2(0.62, 0.36)) * 1.8);

  vec3 base = mix(vec3(0.030, 0.047, 0.098), vec3(0.055, 0.094, 0.200), uv.y);
  // Gentle chapter tint shift: deeper blue mid-page, warmer navy at the ends.
  base = mix(base, vec3(0.038, 0.082, 0.196), chapter * 0.55);
  vec3 accent = vec3(0.145, 0.388, 0.922);

  vec3 col = base;
  col += accent * (neb * 0.09 + halo * 0.15 + near * 0.16);
  col += accent * swell * 0.045 * energy;
  col += accent * line * (0.07 + energy * 0.10 + near * 0.45);

  // Soften the very top/bottom so fixed UI (nav) and the footer sit calmly.
  float calm = mix(0.72, 1.0, smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.78, uv.y));
  col = mix(vec3(0.030, 0.047, 0.098), col, calm);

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

export default function ShaderWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const { scrollYProgress, scrollY } = useScroll();
  // The world settles a beat after the text: heavily damped progress/velocity.
  const worldProgress = useSpring(scrollYProgress, { stiffness: 55, damping: 22, mass: 0.5 });
  const velocity = useVelocity(scrollY);
  const worldVelocity = useSpring(velocity, { stiffness: 70, damping: 24 });

  useEffect(() => {
    if (reduced) return;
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
    const uScroll = gl.getUniformLocation(prog, 'uScroll');
    const uVel = gl.getUniformLocation(prog, 'uVel');

    // Adaptive render scale: start by device class, then follow frame time.
    const smallScreen = window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches;
    const baseScale = Math.min(window.devicePixelRatio || 1, 1.5) * (smallScreen ? 0.55 : 1);
    let scale = baseScale;
    // Setting canvas.width/height resets ALL WebGL state (program unbound,
    // attribs disabled) — re-bind everything and clear to the page navy
    // after every resize, or the adaptive ladder kills the picture.
    const bindState = () => {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0.03, 0.047, 0.098, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    };
    const applySize = () => {
      const w = Math.max(2, Math.round(window.innerWidth * scale));
      const h = Math.max(2, Math.round(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        bindState();
      }
    };
    applySize();
    window.addEventListener('resize', applySize);

    let tx = 0.72;
    let ty = 0.68;
    let mx = tx;
    let my = ty;
    const onPointer = (e: PointerEvent) => {
      tx = e.clientX / Math.max(window.innerWidth, 1);
      ty = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let raf = 0;
    let running = true;
    const start = performance.now();
    let last = start;
    let dtAcc = 0;
    let dtN = 0;
    const frame = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      const dt = now - last;
      last = now;
      // Adaptive ladder: every ~90 frames, step scale toward 60fps headroom.
      dtAcc += dt;
      dtN += 1;
      if (dtN >= 90) {
        const avg = dtAcc / dtN;
        if (avg > 26 && scale > 0.3) {
          scale = Math.max(0.3, scale * 0.8);
          applySize();
        } else if (avg < 14.5 && scale < baseScale) {
          scale = Math.min(baseScale, scale * 1.18);
          applySize();
        }
        dtAcc = 0;
        dtN = 0;
      }
      mx += (tx - mx) * 0.055;
      my += (ty - my) * 0.055;
      const vel = Math.max(-1, Math.min(1, worldVelocity.get() / 1400));
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform1f(uScroll, worldProgress.get());
      gl.uniform1f(uVel, vel);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', applySize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVis);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      // NOTE: never loseContext() here — React StrictMode double-mounts
      // effects in dev, and a lost context stays lost for the remount,
      // leaving a permanently blank (white) canvas.
    };
    // worldProgress/worldVelocity are stable MotionValues for the page lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (reduced) {
    return <div aria-hidden className="world-poster fixed inset-0 z-0" />;
  }
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
