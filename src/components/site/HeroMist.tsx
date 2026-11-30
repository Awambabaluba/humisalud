import { useEffect, useRef } from "react";

// Vapor zen de fondo en toda la portada. Es un shader WebGL de ruido fractal con
// «domain warping»: da volutas de vapor reales (no círculos) que suben despacio,
// respiran (4 s más densas, 6 s se calman) y se diluyen hacia arriba.
// Va fijo detrás del contenido (z-index -1 dentro de la capa de la página), sin
// eventos de ratón; se pinta a media resolución, a ~30 fps, y se para con la
// pestaña oculta. Con «reducir movimiento» se pinta un único fotograma quieto.

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
// En móvil, mediump deja el ruido plano (no se ve vapor): pedir highp si existe.
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_t;
uniform float u_breath;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = r * p * 2.03 + 11.7;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.y;
  float y = gl_FragCoord.y / u_res.y;
  float t = u_t;

  // El vapor sube: la muestra baja con el tiempo.
  vec2 p = uv * 1.35 + vec2(0.0, -t * 0.045);
  vec2 q = vec2(fbm(p + vec2(0.0, t * 0.02)), fbm(p + vec2(5.2, 1.3) - t * 0.015));
  vec2 r = vec2(fbm(p + 3.2 * q + vec2(1.7, 9.2) + t * 0.012),
                fbm(p + 3.2 * q + vec2(8.3, 2.8) - t * 0.01));
  float f = fbm(p + 3.0 * r);

  // Volutas: se queda con las partes densas y suaviza el borde.
  float d = smoothstep(0.38, 0.9, f);
  d *= 0.78 + 0.22 * u_breath;

  // Más presente abajo, se diluye hacia arriba sin desaparecer del todo.
  float sube = mix(1.0, 0.45, smoothstep(0.0, 1.0, y));
  float a = d * sube * 0.5;

  // Verde agua de la marca; lo más denso, algo más profundo.
  vec3 claro = vec3(0.55, 0.78, 0.80);
  vec3 hondo = vec3(0.24, 0.55, 0.59);
  vec3 col = mix(claro, hondo, smoothstep(0.55, 1.0, f));
  gl_FragColor = vec4(col * a, a);
}
`;

const ESCALA = 0.5;
const CICLO_MS = 10000;
const FOTOGRAMA_MS = 1000 / 30;

function compilar(gl: WebGLRenderingContext, tipo: number, src: string) {
  const s = gl.createShader(tipo);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function HeroMist() {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = lienzo.current;
    if (!cv || typeof window === "undefined") return;
    // El vapor es decoración: si algo falla en un móvil concreto, se queda sin
    // vapor, pero nunca debe tumbar la página.
    try {
      return arrancar(cv);
    } catch {
      return;
    }
  }, []);

  return (
    <canvas
      ref={lienzo}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}

function arrancar(cv: HTMLCanvasElement): (() => void) | undefined {
  {
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    if (!gl) return;

    const vs = compilar(gl, gl.VERTEX_SHADER, VERT);
    const fs = compilar(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uT = gl.getUniformLocation(prog, "u_t");
    const uBreath = gl.getUniformLocation(prog, "u_breath");

    const medir = () => {
      const w = Math.max(1, Math.round(window.innerWidth * ESCALA));
      const h = Math.max(1, Math.round(window.innerHeight * ESCALA));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const t0 = performance.now();
    const pinta = (ahora: number) => {
      const c = ((ahora - t0) % CICLO_MS) / CICLO_MS;
      const aliento =
        c < 0.4 ? Math.sin(((c / 0.4) * Math.PI) / 2) : Math.cos((((c - 0.4) / 0.6) * Math.PI) / 2);
      // Arranca algo avanzado para que el primer fotograma ya tenga vapor.
      // El tiempo se recicla cada 10 min para que los números no crezcan sin fin.
      gl.uniform1f(uT, 40 + (((ahora - t0) / 1000) % 600));
      gl.uniform1f(uBreath, aliento);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    medir();
    window.addEventListener("resize", medir);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pinta(t0);
      return () => window.removeEventListener("resize", medir);
    }

    let raf = 0;
    let ultimo = 0;
    const paso = (ahora: number) => {
      raf = 0;
      if (document.hidden) return;
      if (ahora - ultimo >= FOTOGRAMA_MS) {
        ultimo = ahora;
        pinta(ahora);
      }
      raf = requestAnimationFrame(paso);
    };
    const seguir = () => {
      if (!raf && !document.hidden) raf = requestAnimationFrame(paso);
    };
    document.addEventListener("visibilitychange", seguir);
    seguir();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", medir);
      document.removeEventListener("visibilitychange", seguir);
    };
  }
}
