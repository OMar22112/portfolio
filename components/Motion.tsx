"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/*
  All scroll motion for the page. Content is server-rendered and readable without this.
  Reduced motion: nothing here runs except the hover-pan sizing, so every state is final and static.
*/

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

export function Motion() {
  useEffect(() => {
    // Hover pan: each screenshot scrolls by its own height minus the frame height.
    const pans = $$(".pan");
    const setH = (p: HTMLElement) => p.style.setProperty("--h", p.clientHeight + "px");
    const panRO = new ResizeObserver((es) => es.forEach((e) => setH(e.target as HTMLElement)));
    pans.forEach((p) => {
      setH(p);
      panRO.observe(p);
    });

    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.remove("mo");
      return () => panRO.disconnect();
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let wallST: ScrollTrigger | null = null;
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const t = document.querySelector<HTMLElement>(a.getAttribute("href") || "");
      if (!t) return;
      e.preventDefault();
      let y: number | null = null;
      if (wallST && t.classList.contains("site")) {
        const w = $("#wall")!;
        y =
          wallST.start +
          Math.min(Math.max(0, w.scrollWidth - window.innerWidth), Math.max(0, t.offsetLeft - window.innerWidth * 0.04));
      }
      lenis.scrollTo(y !== null ? y : t, { duration: 1.4, offset: y !== null ? 0 : -70 });
    };
    document.addEventListener("click", onAnchor);

    const countUp = (el: HTMLElement, delay = 0) => {
      const to = Number(el.dataset.to);
      const o = { v: 0 };
      el.textContent = "0";
      gsap.to(o, {
        v: to,
        duration: 1.6,
        delay,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = String(Math.round(o.v));
        },
      });
    };

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .from("#name .sw>span", { yPercent: 115, duration: 1.2, stagger: 0.035 }, 0.1)
        .from(".hero .rv", { y: 30, opacity: 0, stagger: 0.12, duration: 1 }, 0.75)
        .from(".top", { y: -30, opacity: 0, duration: 0.8 }, 0.9);
      root.classList.remove("mo");
      $$(".hero .count").forEach((el) => countUp(el, 0.9));
      gsap.to("#name .l2", { xPercent: -6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to("#name .l1", { xPercent: 6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      $$(".split").forEach((h) =>
        gsap.from($$(".sw>span", h), {
          yPercent: 110,
          rotate: 3,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: h, start: "top 88%" },
        }),
      );
      const say = $("#say");
      if (say)
        gsap.fromTo(
          $$(".w", say),
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: say, start: "top 80%", end: "bottom 45%", scrub: true } },
        );
      ScrollTrigger.batch(".rv:not(.hero .rv)", {
        start: "top 90%",
        onEnter: (b) => gsap.from(b, { y: 46, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1 }),
      });
      $$("#apps .ctr").forEach((el) =>
        ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => countUp(el) }),
      );
    });

    const typeAll = (root: HTMLElement, p: number) => {
      const all = $$(".ty", root);
      all.forEach((d, i) => {
        const t = d.dataset.t || "";
        const k = clamp01((p - i / all.length) * all.length);
        d.textContent = Array.from(t).slice(0, Math.round(Array.from(t).length * k)).join("");
      });
    };

    const build = (ch: HTMLElement, wide: boolean) => {
      const id = ch.id;
      const steps = $$("li", ch.querySelector(".steps")!);
      const st: ScrollTrigger.Vars = wide
        ? { trigger: ch, start: "top top", end: "+=220%", pin: true, scrub: 0.6, anticipatePin: 1 }
        : { trigger: ch.querySelector(".stage"), start: "top 85%", end: "bottom 30%", scrub: 0.6 };
      if (wide) ch.classList.add("dim");
      const setStep = (p: number) => {
        const n = Math.min(steps.length - 1, Math.floor(p * steps.length));
        steps.forEach((s, i) => s.classList.toggle("on", i === n));
      };
      const tl = gsap.timeline({ scrollTrigger: { ...st, onUpdate: (s) => wide && setStep(s.progress) } });
      if (wide) setStep(0);
      tl.fromTo($(".pz", ch), { yPercent: 10, scale: 1.12, opacity: 0.35 }, { yPercent: -6, scale: 1, opacity: 1, ease: "none", duration: 1 }, 0);

      if (id === "arator") {
        const calls = $$("[data-calls]", ch);
        const ages = $$("[data-age]", ch);
        const chip = $("#st3", ch)!;
        const age3 = $("#age3", ch)!;
        const cnt = $(".ctr", ch)!;
        tl.from($(".mon", ch), { y: 60, opacity: 0, duration: 0.18, ease: "power2.out" }, 0)
          .from($("#err", ch), { y: 40, opacity: 0, duration: 0.15 }, 0.5)
          .from($("#cibar", ch), { scaleX: 0, duration: 0.25, ease: "none" }, 0.72)
          .to(
            {},
            {
              duration: 1,
              onUpdate() {
                const p = this.progress();
                calls.forEach((c) => (c.textContent = String(Math.round(Number(c.dataset.calls) * (0.2 + 0.8 * clamp01(p * 1.3))))));
                ages.forEach((a, i) => (a.textContent = String(1 + Math.round((p * 53 + i * 2) % 4))));
                const a3 = Math.round(2 + p * 92);
                age3.textContent = String(a3);
                chip.textContent = a3 < 20 ? "running" : a3 < 50 ? "slow" : "stalled";
                chip.className = "chip" + (a3 < 20 ? "" : a3 < 50 ? " slow" : " hung");
                cnt.textContent = String(Math.round(760 * clamp01((p - 0.72) / 0.25)));
              },
            },
            0,
          );
      }
      if (id === "opener") {
        const nodes = $$(".node", ch);
        const pk = $$(".pkt", ch);
        const rungs = $$(".rung", ch);
        tl.from($(".pipe", ch), { y: 50, opacity: 0, duration: 0.15 }, 0)
          .from($("#wire", ch), { scaleX: 0, duration: 0.35, ease: "none" }, 0.05)
          .from($(".ladder", ch), { y: 40, opacity: 0, duration: 0.15 }, 0.45);
        const ends = [22, 38, 70, 86, 92];
        pk.forEach((p, i) =>
          tl
            .fromTo(p, { left: "6%", opacity: 1, y: 0 }, { left: ends[i] + "%", duration: 0.28, ease: "none", immediateRender: false }, 0.08 + i * 0.05)
            .to(p, { opacity: i < 2 ? 0 : 1, y: i < 2 ? 26 : 0, duration: 0.05 }, 0.37 + i * 0.05),
        );
        tl.to(
          {},
          {
            duration: 1,
            onUpdate() {
              const p = this.progress();
              nodes.forEach((n, i) => n.classList.toggle("on", p > i * 0.07 + 0.04));
              const r = p < 0.5 ? -1 : p < 0.6 ? 0 : p < 0.7 ? 1 : 2;
              rungs.forEach((g, i) => {
                const s = r < 0 ? "standby" : i < r ? "blocked" : i === r ? (r === 2 ? "reading" : "trying") : "standby";
                g.className = "rung" + (r >= 0 && i < r ? " x" : i === r && r === 2 ? " ok" : "");
                g.lastElementChild!.textContent = s;
              });
            },
          },
          0,
        );
      }
      if (id === "hiraku") {
        const langs = $$("#langs span", ch);
        const sent = $("#sent", ch)!;
        const cnt = $(".ctr", ch)!;
        const btn = $(".btn", ch)!;
        tl.from($(".form", ch), { y: 60, opacity: 0, duration: 0.15 }, 0)
          .from($(".safe", ch), { x: 40, opacity: 0, duration: 0.15 }, 0.6)
          .to(
            {},
            {
              duration: 1,
              onUpdate() {
                const p = this.progress();
                typeAll(ch, clamp01(p / 0.58));
                sent.style.opacity = p > 0.64 ? "1" : "0";
                btn.style.transform = p > 0.6 && p < 0.64 ? "scale(.94)" : "none";
                cnt.textContent = String(Math.round(340 * clamp01((p - 0.7) / 0.25)));
                const L = p < 0.8 ? 0 : p < 0.9 ? 1 : 2;
                langs.forEach((s, i) => s.classList.toggle("on", i === L));
              },
            },
            0,
          );
      }
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px)", () => {
      $$(".ch").forEach((c) => build(c, true));
      const hw = $("#hwrap")!;
      const wall = $("#wall")!;
      const pi = $("#progi")!;
      const cnt = $("#cnt")!;
      hw.classList.add("hs");
      wall.classList.remove("wrap");
      cnt.hidden = false;
      pans.forEach(setH);
      const dist = () => Math.max(0, wall.scrollWidth - window.innerWidth);
      const tw = gsap.to(wall, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: hw,
          start: "top 10%",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            pi.style.transform = `scaleX(${Math.max(0.02, s.progress)})`;
          },
        },
      });
      wallST = tw.scrollTrigger ?? null;
      $$(".pan img", wall).forEach((img) =>
        gsap.fromTo(
          img,
          { scale: 1.18 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: img.closest(".site"), containerAnimation: tw, start: "left right", end: "center center", scrub: true } },
        ),
      );
      return () => {
        wallST = null;
        $$(".ch").forEach((c) => c.classList.remove("dim"));
        hw.classList.remove("hs");
        wall.classList.add("wrap");
        cnt.hidden = true;
      };
    });
    mm.add("(max-width: 960px)", () => {
      $$(".ch").forEach((c) => build(c, false));
      $$(".site").forEach((s) =>
        gsap.from(s, { y: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 92%" } }),
      );
    });

    // Images and fonts change heights after first layout.
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") requestAnimationFrame(refresh);
    else window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);

    return () => {
      document.removeEventListener("click", onAnchor);
      window.removeEventListener("load", refresh);
      mm.revert();
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      panRO.disconnect();
    };
  }, []);

  return null;
}
