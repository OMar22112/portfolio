"use client";

import { useEffect, useRef } from "react";

/*
  Full-page background: domain-warped ink with steel contour lines.
  Each section with data-fx sets a mood [speed, warp, red, steel, intensity]; the shader eases between them.
  Half resolution, DPR capped at 1.5, paused while the tab is hidden.
  Reduced motion: one still frame, repainted after scrolling stops. No WebGL: the plain page background shows.
*/

const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FS = `precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;uniform float sc;uniform vec4 k;uniform float in_;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,-.6,.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=R*p*2.03;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y*1.6;p.y-=sc*.35;
 vec2 mm=(m-.5*r)/r.y*1.6;vec2 dv=p-mm;float d=length(dv);p+=dv*.2*exp(-d*d*2.2)*sin(d*9.-t*1.3);
 float T=t*.04;vec2 q=vec2(fbm(p+vec2(0.,T)),fbm(p+vec2(5.2,1.3)-T));
 vec2 w=vec2(fbm(p+k.y*q+vec2(1.7,9.2)+T*1.4),fbm(p+k.y*q+vec2(8.3,2.8)-T));float f=fbm(p+k.y*w);
 vec3 bg=vec3(.043,.043,.047),red=vec3(.62,.08,.05),steel=vec3(.62,.72,.82);
 vec3 c=mix(bg,red,smoothstep(.42,.98,f)*k.z);
 c=mix(c,vec3(.13,.15,.17),smoothstep(.45,1.1,length(w))*.45*k.w);
 float ln=abs(fract(f*8.)-.5);c+=steel*.16*k.w*(1.-smoothstep(0.,.045,ln))*smoothstep(.25,.6,f);
 c=mix(bg,c,in_);c*=1.-.3*smoothstep(.45,1.,length(uv-.5));
 gl_FragColor=vec4(c,1.);}`;

type Mood = [number, number, number, number, number];
const MOOD: Record<string, Mood> = {
  hero: [1, 3, 1, 0.6, 1],
  agents: [0.8, 3.4, 0.8, 0.8, 0.9],
  say: [0.7, 3.6, 0.7, 1, 0.85],
  arator: [0.9, 3.2, 0.55, 1.2, 0.85],
  opener: [1.2, 2.6, 1.1, 0.5, 0.85],
  hiraku: [0.7, 3.8, 0.4, 1.3, 0.85],
  sites: [1.4, 2.4, 0.9, 0.7, 0.8],
  quiet: [0.6, 3, 0.6, 0.6, 0.6],
  end: [1.1, 3.2, 1.15, 0.8, 1],
};
const SCALE = 0.5;

export function Shader() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    } catch {
      gl = null;
    }
    if (!gl) return;
    const g = gl;

    const compile = (type: number, src: string) => {
      const o = g.createShader(type);
      if (!o) return null;
      g.shaderSource(o, src);
      g.compileShader(o);
      return g.getShaderParameter(o, g.COMPILE_STATUS) ? o : null;
    };
    const v = compile(g.VERTEX_SHADER, VS);
    const f = compile(g.FRAGMENT_SHADER, FS);
    const pr = g.createProgram();
    if (!v || !f || !pr) return;
    g.attachShader(pr, v);
    g.attachShader(pr, f);
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
    g.useProgram(pr);

    const buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, buf);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const loc = g.getAttribLocation(pr, "a");
    g.enableVertexAttribArray(loc);
    g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
    const U = {
      r: g.getUniformLocation(pr, "r"),
      t: g.getUniformLocation(pr, "t"),
      m: g.getUniformLocation(pr, "m"),
      sc: g.getUniformLocation(pr, "sc"),
      k: g.getUniformLocation(pr, "k"),
      in_: g.getUniformLocation(pr, "in_"),
    };

    const cur: Mood = [...MOOD.hero];
    let tgt: Mood = MOOD.hero;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) tgt = MOOD[(e.target as HTMLElement).dataset.fx ?? ""] ?? MOOD.quiet;
        }),
      { rootMargin: "-49% 0px -49% 0px" },
    );
    document.querySelectorAll("[data-fx]").forEach((el) => io.observe(el));

    let W = 0;
    let H = 0;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = Math.max(1, Math.round(window.innerWidth * dpr * SCALE));
      H = Math.max(1, Math.round(window.innerHeight * dpr * SCALE));
      cv.width = W;
      cv.height = H;
      g.viewport(0, 0, W, H);
    };
    size();

    const mouse = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let tt = 20;
    let last = performance.now();
    const draw = () => {
      g.uniform2f(U.r, W, H);
      g.uniform1f(U.t, tt);
      g.uniform2f(U.m, mouse.x * W, mouse.y * H);
      g.uniform1f(U.sc, window.scrollY / window.innerHeight);
      g.uniform4f(U.k, cur[0], cur[1], cur[2], cur[3]);
      g.uniform1f(U.in_, cur[4]);
      g.drawArrays(g.TRIANGLES, 0, 3);
    };

    const cleanups: (() => void)[] = [];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      const paint = () => {
        for (let i = 0; i < 5; i++) cur[i] = tgt[i];
        draw();
      };
      paint();
      let pend: ReturnType<typeof setTimeout> | 0 = 0;
      const onScroll = () => {
        if (!pend)
          pend = setTimeout(() => {
            pend = 0;
            paint();
          }, 200);
      };
      const onResize = () => {
        size();
        paint();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      cleanups.push(() => {
        if (pend) clearTimeout(pend);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
      });
    } else {
      let raf = 0;
      const loop = (now: number) => {
        raf = 0;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        for (let i = 0; i < 5; i++) cur[i] += (tgt[i] - cur[i]) * Math.min(1, dt * 1.8);
        mouse.x += (mouse.tx - mouse.x) * 0.04;
        mouse.y += (mouse.ty - mouse.y) * 0.04;
        tt += dt * cur[0];
        draw();
        if (!document.hidden) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      const onVis = () => {
        if (!document.hidden && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(loop);
        }
      };
      document.addEventListener("visibilitychange", onVis);
      window.addEventListener("resize", size);
      cleanups.push(() => {
        if (raf) cancelAnimationFrame(raf);
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("resize", size);
      });
    }

    return () => {
      cleanups.forEach((c) => c());
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      g.deleteProgram(pr);
      g.deleteShader(v);
      g.deleteShader(f);
      g.deleteBuffer(buf);
    };
  }, []);

  return <canvas id="fx" ref={ref} aria-hidden="true" />;
}
