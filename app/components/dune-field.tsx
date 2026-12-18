"use client";

import { useEffect, useRef } from "react";

// 3D sand dunes behind the hero title, drawn with plain WebGL2 (no three.js: a few KB instead of ~150 KB).
// - On load the dunes rise from front to back; the cursor moves the sun; scrolling flies the camera forward.
// - The hero photo underneath is the first paint and the fallback: this canvas only fades in once it has
//   drawn a frame, and the photo comes back if WebGL is missing or its context is lost.
// - Skipped entirely for reduced motion and Data Saver. It renders only while the hero is on screen,
//   caps the pixel ratio and lowers its resolution on slow devices.

const VERTEX = `#version 300 es
precision highp float;
in vec2 aGrid;            // 0..1 across (x) and into the distance (y)
uniform mat4 uViewProj;
uniform float uTime;
uniform float uRise;      // 0 → 1 load animation
out vec3 vWorld;
out vec3 vNormal;

// 2D simplex noise, Ashima Arts / Stefan Gustavson (MIT).
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 a0 = x - floor(x + 0.5);
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// |x| with a rounded tip: crests stay crisp without saw-tooth spikes between grid vertices.
float softAbs(float x) { return sqrt(x * x + 0.015); }

// Wind-shaped dunes: ridges (1 - |noise|) on a warped domain, over a slow swell.
// \`fine\` fades the small detail out in the distance, where the grid is too coarse for it.
float dune(vec2 p, float fine) {
  vec2 q = p + 0.45 * vec2(snoise(p * 0.3 + 3.1), snoise(p * 0.3 - 7.4));
  float ridge = 1.0 - softAbs(snoise(q * vec2(0.3, 0.55)));
  float swell = snoise(p * 0.15) * 0.5 + 0.5;
  float detail = 1.0 - softAbs(snoise(q * 1.6));
  return ridge * ridge * 0.75 + swell * 0.7 + detail * 0.08 * fine;
}

void main() {
  // Trapezoid grid that widens with distance, so vertices stay evenly spread on screen.
  float depth = pow(aGrid.y, 1.7);
  float z = mix(4.5, -24.0, depth);   // starts under the camera so the bottom edge is never empty
  float x = (aGrid.x - 0.5) * 2.0 * mix(5.0, 34.0, depth);
  vec2 p = vec2(x, z) + vec2(uTime * 0.04, 0.0);   // the whole field drifts slowly with the wind

  // Rise in a wave that starts at the front and rolls to the horizon.
  float k = clamp(uRise * 1.8 - aGrid.y * 0.8, 0.0, 1.0);
  // Flatter towards the horizon: keeps the far silhouette smooth behind the title.
  float amp = 0.6 * k * k * (3.0 - 2.0 * k) * (1.0 - 0.7 * depth);

  float fine = 1.0 - depth;
  float h = dune(p, fine);
  float e = 0.06;
  float hx = dune(p + vec2(e, 0.0), fine);
  float hz = dune(p + vec2(0.0, e), fine);
  vNormal = normalize(vec3(-(hx - h) / e * amp, 1.0, -(hz - h) / e * amp));
  vWorld = vec3(x, h * amp, z);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec3 n = normalize(vNormal);
  // Fine wind ripples on the sand, drifting slowly.
  float ripple = sin(dot(vWorld.xz, vec2(7.0, 2.2)) + vWorld.y * 5.0 - uTime * 0.5);
  n = normalize(n + vec3(ripple * 0.05, 0.0, ripple * 0.015));

  // Low sun, high contrast, like the black and white dune photo in the design.
  float light = pow(max(dot(n, uSun), 0.0), 1.6);
  vec3 toEye = normalize(uEye - vWorld);
  float sheen = pow(max(dot(reflect(-uSun, n), toEye), 0.0), 20.0) * 0.18;
  vec3 color = vec3(0.86, 0.84, 0.81) * (0.03 + 0.97 * light) + sheen;

  float fog = smoothstep(5.0, 17.0, length(vWorld - uEye));
  color = mix(color, vec3(0.039), fog);                 // fades into the #0a0a0a hero background
  color += (hash(gl_FragCoord.xy + fract(uTime) * 97.0) - 0.5) * 0.07;   // film grain
  outColor = vec4(color, 1.0);
}`;

const RISE_SECONDS = 2.6;

export default function DuneField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    if (!canvas || !hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Data Saver: navigator.connection is not in every browser (nor in the TS DOM types).
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;

    const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });
    if (!gl) return; // keep the photo

    const program = createProgram(gl, VERTEX, FRAGMENT);
    if (!program) return;

    // Fewer vertices on small screens; the shape stays the same.
    const small = window.innerWidth < 768;
    const cols = small ? 120 : 220;
    const rows = small ? 90 : 160;
    const grid = new Float32Array(cols * rows * 2);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid[(r * cols + c) * 2] = c / (cols - 1);
        grid[(r * cols + c) * 2 + 1] = r / (rows - 1);
      }
    }
    const indices = new Uint16Array((cols - 1) * (rows - 1) * 6); // cols * rows stays under 65536
    let n = 0;
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const i = r * cols + c;
        indices.set([i, i + 1, i + cols, i + 1, i + cols + 1, i + cols], n);
        n += 6;
      }
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, grid, gl.STATIC_DRAW);
    const aGrid = gl.getAttribLocation(program, "aGrid");
    gl.enableVertexAttribArray(aGrid);
    gl.vertexAttribPointer(aGrid, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0.039, 0.039, 0.039, 1);
    const u = {
      viewProj: gl.getUniformLocation(program, "uViewProj"),
      time: gl.getUniformLocation(program, "uTime"),
      rise: gl.getUniformLocation(program, "uRise"),
      sun: gl.getUniformLocation(program, "uSun"),
      eye: gl.getUniformLocation(program, "uEye"),
    };

    // Render size: device pixels capped at 1.5×, lowered further if frames are slow.
    let quality = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    // Cursor → sun direction and a little camera parallax, eased every frame.
    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let frame = 0;
    let visible = true;
    let stopped = false; // gave up (too slow or context lost): the photo stays
    let start = 0;
    let shown = false;
    let slowFrames = 0;
    let sampledFrames = 0;
    let last = 0;

    const draw = (now: number) => {
      frame = 0;
      if (!visible) return;
      if (!start) start = now;
      const t = (now - start) / 1000;

      // After the rise, sample 90 frames; if most are slow (< ~45 fps) render at a lower resolution,
      // and if that is still slow, stop and give the photo back.
      if (last && t > RISE_SECONDS && sampledFrames < 90) {
        sampledFrames++;
        if (now - last > 22) slowFrames++;
        if (sampledFrames === 90 && slowFrames > 45) {
          if (quality === 1) {
            quality = 0.6;
            resize();
            sampledFrames = 0;
            slowFrames = 0;
          } else {
            stopped = true;
            delete hero.dataset.webgl;
            return;
          }
        }
      }
      last = now;

      eased.x += (pointer.x - eased.x) * 0.05;
      eased.y += (pointer.y - eased.y) * 0.05;
      const scroll = Math.min(Math.max(window.scrollY / hero.clientHeight, 0), 1);
      const rise = Math.min(t / RISE_SECONDS, 1);

      // Low camera looking slightly up: the horizon sits under the title, like the photo in the design.
      const eye: Vec3 = [eased.x * 0.6, 1.1 - scroll * 0.4 + (1 - easeOut(rise)) * 1.0, 4.0 - scroll * 6.0];
      const target: Vec3 = [eased.x * 1.5, 1.5 - scroll * 1.6, -8.0 - scroll * 6.0];
      const aspect = canvas.width / canvas.height;
      // Narrow screens get a wider lens so the dunes still fill the frame.
      const fov = aspect < 1 ? 1.05 : 0.75;
      const viewProj = multiply(perspective(fov, aspect, 0.1, 60), lookAt(eye, target));

      const azimuth = -0.9 + eased.x * 0.6;
      const elevation = 0.32 - eased.y * 0.12;
      const sun: Vec3 = [Math.cos(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.sin(azimuth) * Math.cos(elevation)];

      gl.uniformMatrix4fv(u.viewProj, false, viewProj);
      gl.uniform1f(u.time, t);
      gl.uniform1f(u.rise, rise);
      gl.uniform3fv(u.sun, sun);
      gl.uniform3fv(u.eye, eye);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

      if (!shown) {
        shown = true;
        hero.dataset.webgl = "on"; // fades the canvas in and the photo out (see the hero classes)
      }
      frame = requestAnimationFrame(draw);
    };

    // Only render while the hero is on screen (the browser already pauses hidden tabs).
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !stopped;
      last = 0; // the gap while hidden is not a slow frame
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });
    visibility.observe(canvas);

    const onContextLost = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      visible = false;
      stopped = true;
      delete hero.dataset.webgl; // show the photo again
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      delete hero.dataset.webgl;
      // Free the GPU memory now instead of waiting for garbage collection.
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 group-data-[webgl=on]:opacity-100"
    />
  );
}

function createProgram(gl: WebGL2RenderingContext, vertexSource: string, fragmentSource: string) {
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      return null;
    }
    return shader;
  };
  const vs = compile(gl.VERTEX_SHADER, vertexSource);
  const fs = compile(gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    return null;
  }
  return program;
}

// Minimal column-major 4×4 matrix helpers (all this scene needs).
type Vec3 = [number, number, number];

function easeOut(x: number) {
  return 1 - (1 - x) ** 3;
}

function perspective(fovY: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovY / 2);
  const nf = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
}

function lookAt(eye: Vec3, target: Vec3) {
  const z = normalize([eye[0] - target[0], eye[1] - target[1], eye[2] - target[2]]);
  const x = normalize(cross([0, 1, 0], z));
  const y = cross(z, x);
  return new Float32Array([
    x[0], y[0], z[0], 0,
    x[1], y[1], z[1], 0,
    x[2], y[2], z[2], 0,
    -dot(x, eye), -dot(y, eye), -dot(z, eye), 1,
  ]);
}

function multiply(a: Float32Array, b: Float32Array) {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += a[k * 4 + row] * b[col * 4 + k];
      out[col * 4 + row] = sum;
    }
  }
  return out;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function dot(a: Vec3, b: Vec3) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
