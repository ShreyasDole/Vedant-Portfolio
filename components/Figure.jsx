"use client";
import { useEffect, useRef, useState } from "react";

// Illustrated portrait with a depth map. The shader shifts near pixels more than far ones,
// and fades that shift out below the neck, so the head turns while the shoulders stay put.
const VS = `attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`;
const FS = `precision mediump float;
varying vec2 v; uniform sampler2D img, dep; uniform vec2 m;
void main(){
  float head = 1. - smoothstep(.40, .60, v.y);
  vec2 pivot = vec2(.55, .48);
  float a = -m.x * .018 * head;
  vec2 r = v - pivot;
  vec2 uv = pivot + mat2(cos(a), sin(a), -sin(a), cos(a)) * r;
  uv -= m * vec2(.006, .004) * head;
  vec2 q = uv;
  for (int i = 0; i < 4; i++) {
    float d = texture2D(dep, q).r;
    q = uv - m * vec2(.026, .016) * (d - .55) * head;
  }
  gl_FragColor = texture2D(img, q);
}`;

const load = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

export default function Figure() {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
    if (!gl) return;
    let alive = true, raf = 0, tx = 0, ty = 0, x = 0, y = 0, onMove, ro;

    Promise.all([load("/images/figure.webp"), load("/images/figure-depth.png")]).then(([img, dep]) => {
      if (!alive) return;
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const p = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(p);
      gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      [img, dep].forEach((source, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, i === 0);
        for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]])
          gl.texParameteri(gl.TEXTURE_2D, k, val);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        gl.uniform1i(gl.getUniformLocation(prog, i ? "dep" : "img"), i);
      });
      const m = gl.getUniformLocation(prog, "m");
      const draw = () => { gl.uniform2f(m, x, y); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
      const fit = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = Math.round(canvas.clientWidth * dpr);
        canvas.height = Math.round(canvas.clientHeight * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        draw();
      };
      ro = new ResizeObserver(fit);
      ro.observe(canvas);
      fit();
      setReady(true);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tick = () => {
        x += (tx - x) * 0.07; y += (ty - y) * 0.07;
        draw();
        raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
      };
      const clamp = (n) => Math.max(-1, Math.min(1, n));
      onMove = (e) => {
        const r = canvas.getBoundingClientRect();
        tx = clamp((e.clientX - (r.left + r.width / 2)) / (innerWidth * 0.4));
        ty = clamp((e.clientY - (r.top + r.height * 0.3)) / (innerHeight * 0.6));
        if (!raf) raf = requestAnimationFrame(tick);
      };
      addEventListener("pointermove", onMove, { passive: true });
    });

    return () => { alive = false; cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); ro?.disconnect(); };
  }, []);

  return (
    <div className="figure" role="img" aria-label="Illustration of Vedant, turning to follow the cursor">
      <img src="/images/figure.webp" alt="" style={{ opacity: ready ? 0 : 1 }} />
      <canvas ref={ref} />
    </div>
  );
}
