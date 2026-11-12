import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import { fmt } from "./money";

export const SPRING_OPEN = { type: "spring", duration: 0.32, bounce: 0.1 };
export const SPRING_CLOSE = { type: "spring", duration: 0.32, bounce: 0 };
export const SHEET = { type: "spring", duration: 0.42, bounce: 0.08 };
export const EASE = { duration: 0.2, ease: "easeOut" };

// A number that counts to its new value. With reduced motion it jumps.
export function Num({ value, format = fmt, className }) {
  const ref = useRef(null);
  const prev = useRef(value);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce || prev.current === value) { el.textContent = format(value); prev.current = value; return; }
    const c = animate(prev.current, value, { duration: 0.35, ease: "easeOut", onUpdate: (v) => (el.textContent = format(v)) });
    prev.current = value;
    return () => c.stop();
  }, [value, reduce]);
  return <span ref={ref} className={className}>{format(value)}</span>;
}

const DESIGN_W = 402;
const DESIGN_H = 874;

/* A phone that holds a screen drawn at Kova's real 402 x 874 size and scales it, so proportions never change. */
export function Phone({ children, label, touch }) {
  const ref = useRef(null);
  const [s, setS] = useState(0.8);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setS(el.clientWidth / DESIGN_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="kph" role="group" aria-label={label}>
      <i className="kph__btn kph__btn--a" /><i className="kph__btn kph__btn--b" /><i className="kph__btn kph__btn--c" /><i className="kph__btn kph__btn--p" />
      <div className="kph__frame">
        <div className="kph__screen" ref={ref} style={{ height: DESIGN_H * s }}>
          <div className="ks" style={{ transform: `scale(${s})`, width: DESIGN_W, height: DESIGN_H }}>
            {children}
            <span className="ks-island" aria-hidden="true" />
            {touch && <Touch {...touch} />}
          </div>
          <span className="kph__glass" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function Touch({ x, y, down, show }) {
  return <span className="ks-touch" aria-hidden="true" style={{ transform: `translate(${x - 22}px, ${y - 22}px) scale(${down ? 0.78 : 1})`, opacity: show ? 1 : 0 }} />;
}

/* The stage: an atmospheric backdrop, the phone, a hint chip that narrates the demo, and play controls. */
export function Stage({ tone = "plum", hint, children, auto, caption }) {
  return (
    <div className="kst">
      <div className="kst__hint" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {hint && !(auto && auto.tookOver) && (
            <motion.span key={hint} className="kst__chip" initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}>
              <i className="kst__dot" aria-hidden="true" />
              {hint}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="kst__phone">{children}</div>
      {(auto || caption) && (
        <div className="kst__bar">
          <span className="kst__cap">{auto && auto.tookOver ? "You’re in control" : caption}</span>
          {auto && (
            <span className="kst__ctl">
              <button type="button" onClick={auto.toggle} aria-label={auto.playing ? "Pause the demo" : "Play the demo"}>
                {auto.playing
                  ? <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" /></svg>
                  : <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M6 3.5v13l11-6.5z" /></svg>}
              </button>
              <button type="button" onClick={auto.replay} aria-label="Replay the demo">
                <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M4 10a6 6 0 1 0 2-4.5M4 3.5v3h3" /></svg>
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* Autoplay for the demos, like a short screen recording. The script is an async function that moves the demo's own
   state, so the recording and the hands-on version are the same thing. Touching the phone takes over. */
export function useAutoplay(script, hostRef) {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [tookOver, setTookOver] = useState(false);
  const run = useRef(0);
  const visible = useRef(false);
  const live = useRef(true);
  const scriptRef = useRef(script);
  scriptRef.current = script;

  const stop = useCallback(() => { run.current++; setPlaying(false); }, []);
  const start = useCallback(() => {
    const id = ++run.current;
    setPlaying(true);
    setTookOver(false);
    const wait = (ms) => new Promise((res, rej) => setTimeout(() => (run.current === id ? res() : rej("stop")), ms));
    (async () => {
      try {
        while (run.current === id) { await scriptRef.current({ wait, alive: () => run.current === id }); await wait(1800); }
      } catch (e) { if (e !== "stop") console.error("kova demo script", e); }
    })();
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting && live.current) { live.current = false; start(); }
      else if (!e.isIntersecting) stop();
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); run.current++; };
  }, [reduce, start, stop]);

  const takeOver = useCallback(() => { if (run.current && playing) { stop(); } setTookOver(true); live.current = false; }, [playing, stop]);
  return {
    playing, tookOver, takeOver, supported: !reduce,
    toggle: () => (playing ? stop() : start()),
    replay: () => { stop(); setTimeout(start, 30); },
  };
}

export function Reset({ onClick, label = "Reset demo" }) {
  return <button type="button" className="kd__btn kd__btn--ghost" onClick={onClick}>{label}</button>;
}

/* Where an element sits inside the scaled screen, in the screen's own 402 x 874 pixels. */
export function dpos(host, sel) {
  const el = host?.querySelector(sel);
  const root = host?.querySelector(".ks");
  if (!el || !root) return null;
  const r = el.getBoundingClientRect();
  const sr = root.getBoundingClientRect();
  const k = sr.width / 402;
  return { x: (r.left + r.width / 2 - sr.left) / k, y: (r.top + r.height / 2 - sr.top) / k };
}
