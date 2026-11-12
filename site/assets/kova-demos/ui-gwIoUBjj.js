import { r as P, a as Xr, M as is, j as K, u as sn } from "./main-XDZl4Uji.js";
const rs = /* @__PURE__ */ P.createContext({}), Wa = typeof window < "u", ye = Wa ? P.useLayoutEffect : P.useEffect, rn = /* @__PURE__ */ P.createContext(null);
function os(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function Ut(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const Ct = (e, t, n) => n > t ? t : n < e ? e : n, St = {}, as = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), cs = (e) => typeof e == "object" && e !== null, us = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function _a(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const xt = /* @__NO_SIDE_EFFECTS__ */ (e) => e, ee = (...e) => e.reduce((t, n) => (s) => n(t(s))), kt = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
  const s = t - e;
  return s ? (n - e) / s : 1;
};
class $e {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return os(this.subscriptions, t), () => this.remove(t);
  }
  remove(t) {
    Ut(this.subscriptions, t);
  }
  notify(t, n, s) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1)
        this.subscriptions[0](t, n, s);
      else
        for (let o = 0; o < i; o++) {
          const r = this.subscriptions[o];
          r && r(t, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const it = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, ut = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, Yr = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? e * (1e3 / t) : 0, Ka = (e, t, n) => {
  const s = t - e;
  return ((n - e) % s + s) % s + e;
}, fn = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
// @__NO_SIDE_EFFECTS__
function Ce(e, t, n, s) {
  return e === t && n === s ? xt : (i) => {
    let o = 0, r = 1, a = i;
    for (let c = 0; ; c++) {
      a >= o && a <= r || (a = (o + r) / 2);
      const u = fn(a, e, n) - i;
      if (u * u < 1e-28 || c === 40)
        break;
      u > 0 ? r = a : o = a, a -= u * 1e-7 / (fn(a + 1e-7, e, n) - i - u);
    }
    return fn(a, t, s);
  };
}
const qr = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, ls = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), Zr = /* @__PURE__ */ Ce(0.33, 1.53, 0.69, 0.99), hs = /* @__PURE__ */ ls(Zr), Jr = /* @__PURE__ */ qr(hs), Qr = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * hs(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), fs = (e) => 1 - Math.sin(Math.acos(e)), to = /* @__PURE__ */ ls(fs), eo = /* @__PURE__ */ qr(fs), $a = /* @__PURE__ */ Ce(0.42, 0, 1, 1), Ga = /* @__PURE__ */ Ce(0, 0, 0.58, 1), ds = /* @__PURE__ */ Ce(0.42, 0, 0.58, 1), ps = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// @__NO_SIDE_EFFECTS__
function no(e, t) {
  return /* @__PURE__ */ ps(e) ? e[Ka(0, e.length, t)] : e;
}
const ms = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", za = {
  linear: xt,
  easeIn: $a,
  easeInOut: ds,
  easeOut: Ga,
  circIn: fs,
  circInOut: eo,
  circOut: to,
  backIn: hs,
  backInOut: Jr,
  backOut: Zr,
  anticipate: Qr
}, Ha = (e) => typeof e == "string", In = (e) => {
  if (/* @__PURE__ */ ms(e)) {
    const [t, n, s, i] = e;
    return /* @__PURE__ */ Ce(t, n, s, i);
  } else if (Ha(e))
    return za[e];
  return e;
}, tt = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let Oe;
function Xa() {
  Oe = void 0;
}
const H = {
  now: () => (Oe === void 0 && H.set(tt.isProcessing || St.useManualTiming ? tt.timestamp : performance.now()), Oe),
  set: (e) => {
    Oe = e, queueMicrotask(Xa);
  }
}, Jt = (e) => Math.round(e * 1e5) / 1e5, so = (e) => (t) => typeof t == "string" && t.startsWith(e), io = /* @__PURE__ */ so("--"), Ya = /* @__PURE__ */ so("var(--"), on = (e) => Ya(e) ? qa.test(e.split("/*")[0].trim()) : !1, qa = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function dn(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const re = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => e
}, ve = {
  ...re,
  transform: (e) => Ct(0, 1, e)
}, ke = {
  ...re,
  default: 1
}, gs = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Za(e) {
  return e == null;
}
const Ja = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, ys = (e, t) => (n) => !!(typeof n == "string" && Ja.test(n) && n.startsWith(e) || t && !Za(n) && Object.prototype.hasOwnProperty.call(n, t)), ro = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, o, r, a] = s.match(gs);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(o),
    [n]: parseFloat(r),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, Qa = (e) => Ct(0, 255, e), pn = {
  ...re,
  transform: (e) => Math.round(Qa(e))
}, Ot = {
  test: /* @__PURE__ */ ys("rgb", "red"),
  parse: /* @__PURE__ */ ro("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + pn.transform(e) + ", " + pn.transform(t) + ", " + pn.transform(n) + ", " + Jt(ve.transform(s)) + ")"
}, Le = (e, t, n) => {
  const s = e.substring(1 + t * n, 1 + (t + 1) * n);
  return n > 1 ? s : s + s;
};
function tc(e) {
  const t = e.length > 5 ? 2 : 1, n = Le(e, 3, t);
  return {
    red: parseInt(Le(e, 0, t), 16),
    green: parseInt(Le(e, 1, t), 16),
    blue: parseInt(Le(e, 2, t), 16),
    alpha: n ? parseInt(n, 16) / 255 : 1
  };
}
const Fn = {
  test: /* @__PURE__ */ ys("#"),
  parse: tc,
  transform: Ot.transform
}, Ve = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), Pt = /* @__PURE__ */ Ve("deg"), bt = /* @__PURE__ */ Ve("%"), k = /* @__PURE__ */ Ve("px"), ec = /* @__PURE__ */ Ve("vh"), nc = /* @__PURE__ */ Ve("vw"), ti = {
  ...bt,
  parse: (e) => bt.parse(e) / 100,
  transform: (e) => bt.transform(e * 100)
}, Ht = {
  test: /* @__PURE__ */ ys("hsl", "hue"),
  parse: /* @__PURE__ */ ro("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + bt.transform(Jt(t)) + ", " + bt.transform(Jt(n)) + ", " + Jt(ve.transform(s)) + ")"
}, nt = {
  test: (e) => Ot.test(e) || Fn.test(e) || Ht.test(e),
  parse: (e) => Ot.test(e) ? Ot.parse(e) : Ht.test(e) ? Ht.parse(e) : Fn.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Ot.transform(e) : Ht.transform(e),
  getAnimatableNone: (e) => {
    const t = nt.parse(e);
    return t.alpha = 0, nt.transform(t);
  }
}, sc = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, oo = /* @__PURE__ */ new RegExp(gs.source), ao = /* @__PURE__ */ new RegExp(sc.source, "i");
function ic(e) {
  return isNaN(e) && typeof e == "string" && (oo.test(e) || ao.test(e));
}
const co = "number", uo = "color", rc = "var", oc = "var(", ei = "${}", ac = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
function cc(e) {
  const t = e.toString();
  return oo.test(t) || ao.test(t);
}
function Te(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let o = 0;
  const a = t.replace(ac, (c) => (nt.test(c) ? (s.color.push(o), i.push(uo), n.push(nt.parse(c))) : c.startsWith(oc) ? (s.var.push(o), i.push(rc), n.push(c)) : (s.number.push(o), i.push(co), n.push(parseFloat(c))), ++o, ei)).split(ei);
  return { values: n, split: a, indexes: s, types: i };
}
function uc(e) {
  return Te(e).values;
}
function vs({ split: e, types: t }) {
  const n = e.length;
  return (s) => {
    let i = "";
    for (let o = 0; o < n; o++)
      if (i += e[o], s[o] !== void 0) {
        const r = t[o];
        r === co ? i += Jt(s[o]) : r === uo ? i += nt.transform(s[o]) : i += s[o];
      }
    return i;
  };
}
function lc(e) {
  return vs(Te(e));
}
const hc = (e) => typeof e == "number" ? 0 : nt.test(e) ? nt.getAnimatableNone(e) : e, fc = (e, t) => typeof e == "number" ? t != null && t.trim().endsWith("/") ? e : 0 : hc(e);
function dc(e) {
  const t = Te(e);
  return vs(t)(t.values.map((s, i) => fc(s, t.split[i])));
}
const pt = {
  test: ic,
  parse: uc,
  createTransformer: lc,
  getAnimatableNone: dc
};
function mn(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function pc({ hue: e, saturation: t, lightness: n, alpha: s }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, o = 0, r = 0;
  if (!t)
    i = o = r = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - a;
    i = mn(c, a, e + 1 / 3), o = mn(c, a, e), r = mn(c, a, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(o * 255),
    blue: Math.round(r * 255),
    alpha: s
  };
}
function Ge(e, t) {
  return (n) => n > 0 ? t : e;
}
const q = (e, t, n) => e + (t - e) * n, gn = (e, t, n) => {
  const s = e * e, i = n * (t * t - s) + s;
  return i < 0 ? 0 : Math.sqrt(i);
}, mc = [Fn, Ot, Ht], gc = (e) => mc.find((t) => t.test(e));
function ni(e) {
  const t = gc(e);
  if (!t)
    return !1;
  let n = t.parse(e);
  return t === Ht && (n = pc(n)), n;
}
const si = (e, t) => {
  const n = ni(e), s = ni(t);
  if (!n || !s)
    return Ge(e, t);
  const i = { ...n };
  return (o) => (i.red = gn(n.red, s.red, o), i.green = gn(n.green, s.green, o), i.blue = gn(n.blue, s.blue, o), i.alpha = q(n.alpha, s.alpha, o), Ot.transform(i));
}, On = /* @__PURE__ */ new Set(["none", "hidden"]);
function yc(e, t) {
  return On.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function vc(e, t) {
  return (n) => q(e, t, n);
}
function Ts(e) {
  return typeof e == "number" ? vc : typeof e == "string" ? on(e) ? Ge : nt.test(e) ? si : Sc : Array.isArray(e) ? lo : typeof e == "object" ? nt.test(e) ? si : Tc : Ge;
}
function lo(e, t) {
  const n = [...e], s = n.length, i = e.map((o, r) => Ts(o)(o, t[r]));
  return (o) => {
    for (let r = 0; r < s; r++)
      n[r] = i[r](o);
    return n;
  };
}
function Tc(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = Ts(e[i])(e[i], t[i]));
  return (i) => {
    for (const o in s)
      n[o] = s[o](i);
    return n;
  };
}
function xc(e, t) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const o = t.types[i], r = e.indexes[o][s[o]], a = e.values[r] ?? 0;
    n[i] = a, s[o]++;
  }
  return n;
}
const Sc = (e, t) => {
  const n = Te(e), s = Te(t);
  return n.indexes.var.length === s.indexes.var.length && n.indexes.color.length === s.indexes.color.length && n.indexes.number.length >= s.indexes.number.length ? On.has(e) && !s.values.length || On.has(t) && !n.values.length ? yc(e, t) : ee(lo(xc(n, s), s.values), vs(s)) : Ge(e, t);
}, ii = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function wc(e, t) {
  const n = ii.exec(e);
  if (!n)
    return;
  const s = ii.exec(t);
  if (!s || n[2] !== s[2])
    return;
  const i = n[2], o = parseFloat(n[1]), r = parseFloat(s[1]);
  return (a) => Jt(q(o, r, a)) + i;
}
function xs(e, t, n) {
  if (typeof e == "number" && typeof t == "number" && typeof n == "number")
    return q(e, t, n);
  if (typeof e == "string" && typeof t == "string") {
    const i = wc(e, t);
    if (i)
      return i;
  }
  return Ts(e)(e, t);
}
const Ie = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function Ac(e) {
  let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, i = !1, o;
  const r = /* @__PURE__ */ new Set();
  let a = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function c(l) {
    r.has(l) && (n.add(l), e()), (o = l)(a);
  }
  const u = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (l, h = !1, f = !1) => {
      const d = f && s, p = d ? t : n;
      return h && r.add(l), d && l !== o && p.delete(l), p.add(l), l;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (l) => {
      n.delete(l), r.delete(l);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (l) => {
      if (a = l, s) {
        i = !0;
        return;
      }
      s = !0;
      const h = t;
      t = n, n = h, t.forEach(c), t.clear(), o = void 0, s = !1, i && (i = !1, u.process(l));
    }
  };
  return u;
}
const bc = 40;
function ho(e, t, n = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let s = !1, i = !0;
  const o = () => s = !0, r = Ie.reduce((x, w) => (x[w] = Ac(o), x), {}), { setup: a, read: c, resolveKeyframes: u, preUpdate: l, update: h, preRender: f, render: d, postRender: p } = r, g = () => {
    const x = St.useManualTiming, w = x ? n.timestamp : performance.now();
    s = !1, x || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(w - n.timestamp, bc), 1)), n.timestamp = w, n.isProcessing = !0, a.process(n), c.process(n), u.process(n), l.process(n), h.process(n), f.process(n), d.process(n), p.process(n), n.isProcessing = !1, s && t && (i = !1, e(g));
  }, m = () => {
    s = !0, i = !0, n.isProcessing || e(g);
  };
  return { schedule: Ie.reduce((x, w) => {
    const M = r[w];
    return x[w] = (C, v = !1, S = !1) => (s || m(), M.schedule(C, v, S)), x;
  }, {}), cancel: (x) => {
    for (let w = 0; w < Ie.length; w++)
      r[Ie[w]].cancel(x);
  }, state: n, steps: r };
}
const { schedule: z, cancel: ct, steps: yn } = /* @__PURE__ */ ho(typeof requestAnimationFrame < "u" ? requestAnimationFrame : xt, !0, tt), Ss = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: (n = !0) => z.update(t, n),
    stop: () => ct(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => tt.isProcessing ? tt.timestamp : H.now()
  };
}, fo = (e, t, n = 10) => {
  let s = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let o = 0; o < i; o++)
    s += Math.round(e(o / (i - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, ws = 2e4;
function As(e, t = 50, n = ws, s) {
  let i = 0, o = e.next(i);
  for (; !o.done && i < n; )
    i += t, o = e.next(i);
  return i >= n ? 1 / 0 : i;
}
function po(e, t = 100, n) {
  const { keyframes: s, velocity: i } = e, o = s && s[s.length - 1] - s[0], r = n({
    ...e,
    velocity: i && o ? i * t / o : i,
    keyframes: [0, t]
  }), a = Math.min(As(r), ws);
  return {
    type: "keyframes",
    ease: (c) => r.next(a * c).value / t,
    duration: /* @__PURE__ */ ut(a)
  };
}
const ri = 100, oi = 10, Pc = 1, Mc = 800, mo = 0.3, Dc = 0.3, Cc = 0.01, Vc = 2, Ec = 5e-3, Rc = 0.5, kc = 0.01, Lc = 10, ai = 0.05, go = (e) => e < 0 ? 1 / Math.max(1 + e, ai) : Math.max(1 - e, ai);
function yo(e, t) {
  if (!(e > 1))
    return 1;
  const n = Math.sqrt(e * e - 1), s = e - n, i = e + n, o = 2 * n * Math.exp(-t) * (1 + t);
  return vo((r) => i * Math.exp(-s * r) - s * Math.exp(-i * r) - o, (r) => Math.exp(-i * r) - Math.exp(-s * r), t) / t;
}
function Bn(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Ic = 12;
function vo(e, t, n) {
  let s = n;
  for (let i = 1; i < Ic; i++)
    s = s - e(s) / t(s);
  return s;
}
const vn = 1e-3;
function Fc({ duration: e = Mc, bounce: t = mo }) {
  let n, s;
  const i = go(t);
  e = Ct(kc, Lc, /* @__PURE__ */ ut(e)), i < 1 ? (n = (u) => {
    const l = u * i, h = l * e, f = Bn(u, i), d = Math.exp(-h);
    return vn - l / f * d;
  }, s = (u) => {
    const h = u * i * e, f = i * i * u * u * e, d = Math.exp(-h), p = Bn(u * u, i);
    return (-n(u) + vn > 0 ? -1 : 1) * -f * d / p;
  }) : (n = (u) => {
    const l = Math.exp(-u * e), h = u * e + 1;
    return -vn + l * h;
  }, s = (u) => {
    const l = Math.exp(-u * e), h = -u * (e * e);
    return l * h;
  });
  const o = 5 / e, r = vo(n, s, o), a = r * yo(i, r * e), c = a * a;
  return {
    stiffness: c,
    damping: i * 2 * Math.sqrt(c),
    duration: /* @__PURE__ */ it(e)
  };
}
const jn = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0;
function Tn(e, t) {
  if (jn(e, t))
    return e;
}
function Oc(e) {
  const t = Tn(e.stiffness), n = Tn(e.damping, !0), s = Tn(e.mass), i = {
    ...e,
    stiffness: t ?? ri,
    damping: n ?? oi,
    mass: s ?? Pc,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (t ?? n ?? s) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
  };
  if (i.isTimeDefined) {
    if (e.visualDuration) {
      const o = go(e.bounce || 0), r = 2 * Math.PI / (e.visualDuration * 1.2) * yo(o, 2 * Math.PI / 1.2);
      i.stiffness = r * r, i.damping = 2 * o * Math.sqrt(i.stiffness);
    } else
      Object.assign(i, Fc(i)), i.isResolvedFromDuration = !0;
    (!jn(i.stiffness) || !jn(i.damping, !0)) && (i.stiffness = ri, i.damping = oi);
  }
  return i;
}
function ci(e = Dc, t = mo) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e, s = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], o = { done: !1, value: s }, { stiffness: r, damping: a, mass: c, duration: u, isResolvedFromDuration: l, isTimeDefined: h } = Oc({ ...n }), f = (v) => l ? 0 : -/* @__PURE__ */ ut(v), d = a / (2 * Math.sqrt(r * c)), p = /* @__PURE__ */ ut(Math.sqrt(r / c)), g = d * p, m = {
    target: i,
    delta: i - s,
    velocity: f(n.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, y = () => {
    const v = Math.abs(m.delta) < 5;
    m.restSpeed = n.restSpeed || (v ? Cc : Vc), m.restDelta = n.restDelta || (v ? Ec : Rc);
  };
  y();
  let T, x, w;
  if (d < 1) {
    const v = Bn(p, d), S = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    w = () => {
      S.A = (m.velocity + g * m.delta) / v, S.sinC = g * S.A + m.delta * v, S.cosC = g * m.delta - S.A * v;
    };
    const R = (O) => {
      O !== S.t && (S.t = O, S.env = Math.exp(-g * O), S.sin = Math.sin(v * O), S.cos = Math.cos(v * O));
    };
    T = (O) => (R(O), m.target - S.env * (S.A * S.sin + m.delta * S.cos)), x = (O) => (R(O), S.env * (S.sinC * S.sin + S.cosC * S.cos));
  } else if (d === 1) {
    T = (S) => m.target - Math.exp(-p * S) * (m.delta + (m.velocity + p * m.delta) * S);
    const v = { C: 0 };
    w = () => {
      v.C = m.velocity + p * m.delta;
    }, x = (S) => Math.exp(-p * S) * (p * v.C * S - m.velocity);
  } else {
    const v = p * Math.sqrt(d * d - 1), S = g - v, R = g + v, O = v < 1 || h ? 1 / 0 : 300 / v, j = (W, Q) => Math.exp(Q > O ? (g - W) * O - g * Q : -W * Q), N = { S: 0, F: 0 };
    w = () => {
      const W = (m.velocity + g * m.delta) / v;
      N.S = (m.delta + W) / 2, N.F = (m.delta - W) / 2;
    }, T = (W) => m.target - N.S * j(S, W) - N.F * j(R, W), x = (W) => S * N.S * j(S, W) + R * N.F * j(R, W);
  }
  w();
  const M = l && u || null, C = {
    calculatedDuration: M,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (v, S) => {
      m.target = v[v.length - 1], m.delta = m.target - v[0], m.velocity = f(S), n.restSpeed && n.restDelta || y(), C.calculatedDuration = M, o.done = !1, w();
    },
    velocity: (v) => /* @__PURE__ */ it(x(v)),
    next: (v) => {
      const S = T(v);
      if (l)
        o.done = v >= u;
      else {
        const R = /* @__PURE__ */ it(x(v));
        o.done = Math.abs(R) <= m.restSpeed && Math.abs(m.target - S) <= m.restDelta;
      }
      return o.value = o.done ? m.target : S, o;
    },
    toString: () => {
      const v = Math.min(As(C), ws), S = fo((R) => C.next(v * R).value, v, 30);
      return v + "ms " + S;
    }
  };
  return C;
}
const bs = /* @__PURE__ */ Object.assign(ci, {
  applyToOptions: (e) => {
    const t = po(e, 100, ci);
    return e.ease = t.ease, e.duration = /* @__PURE__ */ it(t.duration), e.type = "keyframes", e;
  }
});
function ze({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: o = 500, modifyTarget: r, min: a, max: c, restDelta: u = 0.5, restSpeed: l }) {
  const h = e[0], f = {
    done: !1,
    value: h
  }, d = (v) => v < a || v > c, p = (v) => a === void 0 ? c : c === void 0 || Math.abs(a - v) < Math.abs(c - v) ? a : c;
  let g = n * t;
  const m = h + g, y = r ? r(m) : m;
  y !== m && (g = y - h);
  const T = (v) => -g * Math.exp(-v / s), x = (v) => {
    const S = T(v);
    f.done = Math.abs(S) <= u, f.value = f.done ? y : v ? y + S : h;
  };
  let w, M;
  const C = (v) => {
    d(f.value) && (w = v, M = bs({
      keyframes: [f.value, p(f.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -T(v) / s * 1e3,
      damping: i,
      stiffness: o,
      restDelta: u,
      restSpeed: l
    }));
  };
  return C(0), {
    calculatedDuration: null,
    next: (v) => {
      let S = !1;
      return !M && w === void 0 && (S = !0, x(v), C(v)), w !== void 0 && v >= w ? M.next(v - w) : (!S && x(v), f);
    }
  };
}
function Bc(e, t, n) {
  const s = [], i = St.mix || xs, o = e.length - 1;
  for (let r = 0; r < o; r++) {
    let a = (n == null ? void 0 : n(e[r], e[r + 1])) || i(e[r], e[r + 1]);
    if (t) {
      const c = Array.isArray(t) ? t[r] || xt : t;
      a = ee(c, a);
    }
    s.push(a);
  }
  return s;
}
function jc(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const o = e.length;
  if (o === 1)
    return () => t[0];
  if (o === 2 && t[0] === t[1])
    return () => t[1];
  const r = e[0] === e[1];
  e[0] > e[o - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const a = Bc(t, s, i), c = a.length, u = (l) => {
    if (r && l < e[0])
      return t[0];
    let h = 0;
    if (c > 1)
      for (; h < e.length - 2 && !(l < e[h + 1]); h++)
        ;
    const f = /* @__PURE__ */ kt(e[h], e[h + 1], l);
    return a[h](f);
  };
  return n ? (l) => u(Ct(e[0], e[o - 1], l)) : u;
}
function To(e, t) {
  const n = e[e.length - 1];
  for (let s = 1; s <= t; s++) {
    const i = /* @__PURE__ */ kt(0, t, s);
    e.push(q(n, 1, i));
  }
}
function ne(e) {
  const t = [0];
  return To(t, e.length - 1), t;
}
function Nc(e, t) {
  return e.map((n) => n * t);
}
function Uc(e, t) {
  return e.map(() => t || ds).splice(0, e.length - 1);
}
function Rt({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut", mixer: i }) {
  const o = typeof t[0] == "number" ? void 0 : i, r = /* @__PURE__ */ ps(s) ? s.map(In) : In(s) || ds, a = {
    done: !1,
    value: t[0]
  };
  let c = -1;
  if (!o) {
    for (let h = 1; h < t.length; h++)
      if (t[h] !== t[h - 1]) {
        if (c >= 0) {
          c = -2;
          break;
        }
        c = h - 1;
      }
  }
  if (c >= 0) {
    const h = n && n.length === t.length ? n : ne(t), f = h[c] * e, d = h[c + 1] * e, p = t[c], g = t[c + 1], m = Array.isArray(r) ? r[c] : r, y = (St.mix || xs)(p, g), T = t.length - 2;
    return {
      calculatedDuration: e,
      next: (x) => (a.value = c && x < f ? y(0) : c < T && (x >= d || !e) ? typeof g == "number" ? g : y(1) : y(m(x >= d || !e ? 1 : x <= f ? 0 : (x - f) / (d - f))), a.done = x >= e, a)
    };
  }
  const u = Nc(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : ne(t),
    e
  ), l = jc(u, t, {
    ease: Array.isArray(r) ? r : Uc(t, r),
    mixer: o
  });
  return {
    calculatedDuration: e,
    next: (h) => (a.value = l(h), a.done = h >= e, a)
  };
}
const Wc = 5;
function _c(e, t, n) {
  const s = Math.max(t - Wc, 0);
  return /* @__PURE__ */ Yr(n - e(s), t - s);
}
function Kc(e, t, n = 0) {
  return t <= 0 ? n : e.velocity ? e.velocity(t) : _c((s) => e.next(s).value, t, e.next(t).value);
}
function xe(e, { repeat: t, repeatType: n = "loop" }, s, i = 1) {
  let o, r, a = 0;
  for (let l = 0; l < e.length; l++) {
    const h = e[l];
    h !== null && (a++ || (o = h), r = h);
  }
  const u = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : a - 1;
  return !u || s === void 0 ? u ? r : o : s;
}
const $c = {
  decay: ze,
  inertia: ze,
  tween: Rt,
  keyframes: Rt,
  spring: bs
};
function xo(e) {
  typeof e.type == "string" && (e.type = $c[e.type]);
}
const Gc = 40, So = (e, t) => t - e > Gc && !St.useManualTiming ? t : e;
function wo(e, t) {
  return {
    kind: e,
    animation: t,
    timestamp: H.now(),
    frameTimestamp: tt.timestamp,
    frameIsProcessing: tt.isProcessing
  };
}
function Ao(e, t, n) {
  const s = globalThis.__MOTION_INSPECT__;
  if (s)
    try {
      s({
        ...wo("animation-start", e),
        options: n ? { ...t, ...n } : t
      });
    } catch {
    }
}
function zc(e, t) {
  const n = globalThis.__MOTION_INSPECT__;
  if (n)
    try {
      n({
        ...wo("layout-animation-start", e),
        node: t
      });
    } catch {
    }
}
class Ps {
  constructor() {
    this.isResolved = !1;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((t) => {
      this._resolve = t;
    })), this._finished;
  }
  updateFinished() {
    this._finished = this._resolve = void 0, this.isResolved = !1;
  }
  notifyFinished() {
    var t;
    this.isResolved = !0, (t = this._resolve) == null || t.call(this);
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(t, n) {
    return this.finished.then(t, n);
  }
}
const Hc = (e) => e / 100, Se = (e) => Math.round(e * 1e4) / 1e4;
class se extends Ps {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var i, o;
      const { motionValue: n } = this.options, s = H.now();
      n && n.updatedAt !== s && this.tick(n.updatedAt = s), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (o = (i = this.options).onStop) == null || o.call(i));
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause(), Ao(this, this.options);
  }
  initAnimation() {
    var h;
    const { options: t } = this;
    xo(t);
    const { type: n = Rt, repeat: s = 0, repeatDelay: i = 0, repeatType: o, velocity: r = 0 } = t;
    let { keyframes: a } = t;
    const c = n || Rt;
    this.mixKeyframes = void 0, c !== Rt && typeof a[0] != "number" && (this.mixKeyframes = ee(Hc, ((h = t.mixer) == null ? void 0 : h.call(t, a[0], a[1])) || xs(a[0], a[1])), a = [0, 100]);
    const u = c(a === t.keyframes ? t : { ...t, keyframes: a });
    o === "mirror" && (this.mirroredGenerator = c({
      ...t,
      keyframes: [...a].reverse(),
      velocity: -r
    })), u.calculatedDuration === null && (u.calculatedDuration = As(u));
    const { calculatedDuration: l } = u;
    this.calculatedDuration = l, this.resolvedDuration = l + i, this.totalDuration = this.resolvedDuration * (s + 1) - i, this.generator = u;
  }
  updateTime(t) {
    this.currentTime = this.holdTime ?? Math.round(t - this.startTime) * this.playbackSpeed;
  }
  tick(t, n = !1) {
    const { generator: s, totalDuration: i, calculatedDuration: o } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: r = 0, keyframes: a, type: c, onUpdate: u, finalKeyframe: l } = this.options;
    this.startTime === this.pendingStartTime && (this.startTime = So(this.startTime, t)), this.pendingStartTime = void 0, this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
    const h = this.currentTime - r * (this.playbackSpeed >= 0 ? 1 : -1), f = this.playbackSpeed >= 0 ? h < 0 : h > i;
    this.currentTime = Math.max(h, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
    const d = this.generate(this.currentTime, f);
    let { done: p } = d;
    f || (p = this.playbackSpeed >= 0 ? o < 1 / 0 ? this.currentTime >= i : p : this.currentTime <= 0);
    const g = this.holdTime === null && (this.state === "finished" || this.state === "running" && p);
    return g && c !== ze && (d.value = xe(a, this.options, l, this.speed)), u && u(d.value), g && this.finish(), d;
  }
  /**
   * This animation's time, including delay, at a timestamp.
   */
  at(t) {
    return this.holdTime ?? Se((t - this.startTime) * this.playbackSpeed);
  }
  /**
   * The value at a timestamp, without changing this animation's state.
   * If resolved, it ends at the last resolved keyframe, which is in the
   * same unit as the others, rather than at finalKeyframe.
   */
  sampleAt(t, n) {
    const { options: s, totalDuration: i } = this, o = this.at(t) - (s.delay || 0);
    return o >= i && s.type !== ze ? xe(s.keyframes, s, n ? void 0 : s.finalKeyframe) : this.generate(Math.max(o, 0), o < 0).value;
  }
  /**
   * The generator's state `currentTime` ms after the delay, without
   * changing the animation's own state.
   */
  generate(t, n) {
    const { generator: s, totalDuration: i, mixKeyframes: o, mirroredGenerator: r, resolvedDuration: a } = this, { keyframes: c, repeat: u, repeatType: l, repeatDelay: h } = this.options;
    let f = t, d = s;
    if (u) {
      const g = Math.min(t, i) / a;
      let m = Math.floor(g), y = g % 1;
      !y && g >= 1 && (y = 1), y === 1 && m--, m = Math.min(m, u + 1), !!(m % 2) && (l === "reverse" ? (y = 1 - y, h && (y -= h / a)) : l === "mirror" && (d = r)), f = Ct(0, 1, y) * a;
    }
    let p;
    return n ? (this.delayState.value = c[0], p = this.delayState) : p = d.next(f), o && !n && (p.value = o(p.value)), p;
  }
  get duration() {
    return /* @__PURE__ */ ut(this.calculatedDuration);
  }
  get iterationDuration() {
    return this.duration + /* @__PURE__ */ ut(this.options.delay ?? 0);
  }
  get time() {
    return /* @__PURE__ */ ut(this.currentTime);
  }
  set time(t) {
    this.state === "finished" && this.updateFinished(), t = /* @__PURE__ */ it(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    return Kc(this.generator, this.currentTime, this.options.velocity);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    n && this.driver && this.updateTime(H.now()), this.playbackSpeed = t, n && this.driver && (this.time = /* @__PURE__ */ ut(this.currentTime));
  }
  play() {
    var i, o;
    if (this.isStopped)
      return;
    const { driver: t = Ss, startTime: n } = this.options;
    this.driver || (this.driver = t((r) => this.tick(r))), (o = (i = this.options).onPlay) == null || o.call(i);
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime / (this.playbackSpeed || 1) : this.startTime || (this.startTime = n ?? (this.pendingStartTime = s)), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(H.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var t, n;
    this.notifyFinished(), this.teardown(), this.state = "finished", (n = (t = this.options).onComplete) == null || n.call(t);
  }
  cancel() {
    var t, n;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (t = this.options).onCancel) == null || n.call(t);
  }
  teardown() {
    var t;
    this.state = "idle", (t = this.driver) == null || t.stop(), this.driver = void 0, this.startTime = this.holdTime = null;
  }
  sample(t) {
    return this.startTime = 0, this.tick(t, !0);
  }
  attachTimeline(t) {
    var n;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), t.observe(this);
  }
}
const Xc = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Yc(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match(gs) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let o = Xc.has(t) ? 1 : 0;
  return s !== n && (o *= 100), t + "(" + o + i + ")";
}
const qc = /\b([a-z-]*)\(.*?\)/gu, Nn = {
  ...pt,
  getAnimatableNone: (e) => {
    const t = e.match(qc);
    return t ? t.map(Yc).join(" ") : e;
  }
}, Un = {
  ...pt,
  getAnimatableNone: (e) => {
    const t = pt.parse(e);
    return pt.createTransformer(e)(t.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, ui = {
  ...re,
  transform: Math.round
}, bo = {
  rotate: Pt,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Pt,
  rotateX: Pt,
  rotateY: Pt,
  rotateZ: Pt,
  scale: ke,
  scaleX: ke,
  scaleY: ke,
  scaleZ: ke,
  skew: Pt,
  skewX: Pt,
  skewY: Pt,
  distance: k,
  translateX: k,
  translateY: k,
  translateZ: k,
  x: k,
  y: k,
  z: k,
  perspective: k,
  transformPerspective: k,
  opacity: ve,
  originX: ti,
  originY: ti,
  originZ: k
}, Mt = {
  // Border props
  borderWidth: k,
  borderTopWidth: k,
  borderRightWidth: k,
  borderBottomWidth: k,
  borderLeftWidth: k,
  borderRadius: k,
  borderTopLeftRadius: k,
  borderTopRightRadius: k,
  borderBottomRightRadius: k,
  borderBottomLeftRadius: k,
  // Positioning props
  width: k,
  maxWidth: k,
  height: k,
  maxHeight: k,
  top: k,
  right: k,
  bottom: k,
  left: k,
  inset: k,
  insetBlock: k,
  insetBlockStart: k,
  insetBlockEnd: k,
  insetInline: k,
  insetInlineStart: k,
  insetInlineEnd: k,
  // Spacing props
  padding: k,
  paddingTop: k,
  paddingRight: k,
  paddingBottom: k,
  paddingLeft: k,
  paddingBlock: k,
  paddingBlockStart: k,
  paddingBlockEnd: k,
  paddingInline: k,
  paddingInlineStart: k,
  paddingInlineEnd: k,
  margin: k,
  marginTop: k,
  marginRight: k,
  marginBottom: k,
  marginLeft: k,
  marginBlock: k,
  marginBlockStart: k,
  marginBlockEnd: k,
  marginInline: k,
  marginInlineStart: k,
  marginInlineEnd: k,
  // Typography
  fontSize: k,
  // Misc
  backgroundPositionX: k,
  backgroundPositionY: k,
  ...bo,
  zIndex: ui,
  // SVG
  fillOpacity: ve,
  strokeOpacity: ve,
  numOctaves: ui
}, Zc = {
  ...Mt,
  // Color props
  color: nt,
  backgroundColor: nt,
  outlineColor: nt,
  fill: nt,
  stroke: nt,
  // Border props
  borderColor: nt,
  borderTopColor: nt,
  borderRightColor: nt,
  borderBottomColor: nt,
  borderLeftColor: nt,
  filter: Nn,
  WebkitFilter: Nn,
  mask: Un,
  WebkitMask: Un
}, Po = (e) => Zc[e], Jc = /* @__PURE__ */ new Set([Nn, Un]);
let li, hi, xn;
function Ms(e, t) {
  if (e === li && t === hi)
    return xn;
  let n = Po(e);
  return Jc.has(n) || (n = pt), xn = n.getAnimatableNone ? n.getAnimatableNone(t) : void 0, li = e, hi = t, xn;
}
function Qc(e) {
  for (let t = 1; t < e.length; t++)
    e[t] ?? (e[t] = e[t - 1]);
}
const Bt = (e) => e * 180 / Math.PI, Wn = (e) => {
  const t = Bt(Math.atan2(e[1], e[0]));
  return _n(t);
}, tu = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scaleZ: () => 1,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: Wn,
  rotateZ: Wn,
  skewX: (e) => Bt(Math.atan(e[1])),
  skewY: (e) => Bt(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, _n = (e) => (e = e % 360, e < 0 && (e += 360), e), fi = Wn, di = (e) => Math.hypot(e[0], e[1]), pi = (e) => Math.hypot(e[4], e[5]), eu = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: di,
  scaleY: pi,
  scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
  scale: (e) => (di(e) + pi(e)) / 2,
  rotateX: (e) => _n(Bt(Math.atan2(e[6], e[5]))),
  rotateY: (e) => _n(Bt(Math.atan2(-e[2], e[0]))),
  rotateZ: fi,
  rotate: fi,
  skewX: (e) => Bt(Math.atan(e[4])),
  skewY: (e) => Bt(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function we(e) {
  return e.includes("scale") ? 1 : 0;
}
function Ds(e, t) {
  if (!e || e === "none")
    return we(t);
  const n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
  if (!n)
    return we(t);
  const s = (n[1] ? eu : tu)[t], i = n[2].split(",").map((o) => parseFloat(o));
  return typeof s == "function" ? s(i) : i[s];
}
const Mo = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return Ds(n, t);
}, wt = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "scaleZ",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], lt = /* @__PURE__ */ new Set([...wt, "pathRotation"]), mi = (e) => e === re || e === k, nu = /* @__PURE__ */ new Set(["x", "y", "z"]), su = /* @__PURE__ */ wt.filter((e) => !nu.has(e));
function iu(e) {
  const t = [];
  return su.forEach((n) => {
    const s = e.getValue(n);
    if (s !== void 0) {
      const i = s.get(), o = n.startsWith("scale") ? 1 : 0;
      if (i === o)
        return;
      t.push([n, i]), s.set(o);
    }
  }), t;
}
const ru = /* @__PURE__ */ new Set(["bottom", "right"]);
function gi(e, t, n, s, i, o) {
  const r = parseFloat(e);
  if (!isNaN(r))
    return r;
  const { min: a, max: c } = t()[n], u = c - a;
  return o === "border-box" ? u : u - parseFloat(s) - parseFloat(i);
}
const yi = ({ transform: e }) => Ds(e, "x"), vi = ({ transform: e }) => Ds(e, "y"), Sn = {
  // Dimensions
  width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: s }, i) => gi(e, i, "x", t, n, s),
  height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: s }, i) => gi(e, i, "y", t, n, s),
  top: ({ top: e }) => parseFloat(e),
  left: ({ left: e }) => parseFloat(e),
  bottom: ({ top: e }, t) => {
    const { y: n } = t();
    return parseFloat(e) + (n.max - n.min);
  },
  right: ({ left: e }, t) => {
    const { x: n } = t();
    return parseFloat(e) + (n.max - n.min);
  },
  // Transform, including translate longform names
  x: yi,
  y: vi,
  translateX: yi,
  translateY: vi
}, jt = /* @__PURE__ */ new Set();
let Kn = !1, $n = !1, Gn = !1;
function Do() {
  if ($n) {
    const e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    jt.forEach((i) => {
      i.needsMeasurement && (e.push(i), t.add(i.element), ru.has(i.name) && n.add(i.element));
    });
    const s = /* @__PURE__ */ new Map();
    n.forEach((i) => {
      const o = iu(i);
      o.length && (s.set(i, o), i.render());
    }), e.forEach((i) => i.measureInitialState()), t.forEach((i) => {
      i.render();
      const o = s.get(i);
      o && o.forEach(([r, a]) => {
        var c;
        (c = i.getValue(r)) == null || c.set(a);
      });
    }), e.forEach((i) => i.measureEndState()), e.forEach((i) => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  $n = !1, Kn = !1, jt.forEach((e) => e.complete(Gn)), jt.clear();
}
function Co() {
  jt.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && ($n = !0);
  });
}
function ou() {
  Gn = !0, Co(), Do(), Gn = !1;
}
function au(e, t, n) {
  if (typeof e == "string") {
    if (as(e) || us(e))
      return parseFloat(e);
    if (!pt.test(e) && pt.test(n))
      return Ms(t, n);
  }
  return e ?? void 0;
}
class Cs {
  constructor(t, n, s, i, o, r = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = o, this.isAsync = r;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (jt.add(this), Kn || (Kn = !0, z.read(Co), z.resolveKeyframes(Do))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: s, motionValue: i } = this;
    if (t[0] === null) {
      const o = i == null ? void 0 : i.get(), r = t[t.length - 1];
      if (o !== void 0)
        t[0] = o;
      else if (s && n) {
        const a = au(s.readValue(n, r), n, r);
        a !== void 0 && (t[0] = a);
      }
      t[0] === void 0 && (t[0] = r), i && o === void 0 && i.set(t[0]);
    }
    Qc(t);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(t = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), jt.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (jt.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Ee = (e) => e.startsWith("--");
function Vo(e, t, n) {
  Ee(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
const cu = {};
function Eo(e, t) {
  const n = /* @__PURE__ */ _a(e);
  return () => cu[t] ?? n();
}
const uu = /* @__PURE__ */ Eo(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Vs = /* @__PURE__ */ Eo(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Xt = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, zn = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Xt([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Xt([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Xt([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Xt([0.33, 1.53, 0.69, 0.99])
};
function Ro(e, t) {
  if (e)
    return typeof e == "function" ? Vs() ? fo(e, t) : "ease-out" : /* @__PURE__ */ ms(e) ? Xt(e) : Array.isArray(e) ? e.map((n) => Ro(n, t) || zn.easeOut) : zn[e];
}
function lu(e, t, n, { delay: s = 0, duration: i = 300, repeat: o = 0, repeatType: r = "loop", ease: a = "easeOut", times: c } = {}, u = void 0) {
  const l = {
    [t]: n
  };
  c && (l.offset = c);
  const h = Ro(a, i);
  Array.isArray(h) && (l.easing = h);
  const f = {
    delay: s,
    duration: i,
    easing: Array.isArray(h) ? "linear" : h,
    fill: "both",
    iterations: o + 1,
    direction: r === "reverse" ? "alternate" : "normal"
  };
  return u && (f.pseudoElement = u), e.animate(l, f);
}
function Es(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function hu({ type: e, ...t }) {
  return Es(e) && Vs() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class ko extends Ps {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t)
      return;
    const { element: n, name: s, keyframes: i, pseudoElement: o, allowFlatten: r = !1, finalKeyframe: a, onComplete: c } = t;
    this.isPseudoElement = !!o, this.allowFlatten = r, this.options = t;
    const u = hu(t);
    this.animation = lu(n, s, i, u, o), u.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
      var l;
      if (this.animation.onfinish = null, this.finishedTime = this.time, !o) {
        const h = xe(i, this.options, a, this.speed);
        (l = this.updateMotionValue) == null || l.call(this, h), Vo(n, s, h), this.animation.cancel();
      }
      c == null || c(), this.notifyFinished();
    }, Ao(this, t, u);
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.onfinish = this.onFinish, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var t, n;
    this.isStopped || (this.animation.onfinish = this.onFinish), (n = (t = this.animation).finish) == null || n.call(t);
  }
  cancel() {
    this.animation.onfinish = null;
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    this.isStopped || (this.isStopped = !0, !(this.state === "idle" || this.finishedTime !== null) && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel()));
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    var n, s, i;
    const t = (n = this.options) == null ? void 0 : n.element;
    !this.isPseudoElement && (t != null && t.isConnected) && ((i = (s = this.animation).commitStyles) == null || i.call(s));
  }
  get duration() {
    var n, s;
    const t = ((s = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : s.call(n).duration) || 0;
    return /* @__PURE__ */ ut(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ ut(t);
  }
  get time() {
    return /* @__PURE__ */ ut(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ it(t), n && (this.animation.pause(), this.updateFinished());
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    t < 0 && (this.finishedTime = null), this.animation.playbackRate = t;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(t) {
    this.manualStartTime = this.animation.startTime = t;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: t, onAttach: n, observe: s }) {
    var i;
    return this.allowFlatten && ((i = this.animation.effect) == null || i.updateTiming({ easing: "linear" })), this.animation.onfinish = this.onFinish = null, t && uu() ? (this.animation.timeline = t, n == null || n(this.animation), xt) : s(this);
  }
}
const Lo = {
  anticipate: Qr,
  backInOut: Jr,
  circInOut: eo
};
function fu(e) {
  return e in Lo;
}
function du(e) {
  typeof e.ease == "string" && fu(e.ease) && (e.ease = Lo[e.ease]);
}
const He = 10;
class pu extends ko {
  constructor(t) {
    du(t), xo(t), super(t), t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime), this.options = t;
  }
  /**
   * The animation's time now, in ms. Wall-clock rather than WAAPI's
   * currentTime while running, as under CPU load currentTime may not
   * reflect the actual elapsed time, causing incorrect sampling and
   * visual jumps.
   */
  elapsed() {
    return this.state === "running" ? (H.now() - this.startTime) * this.speed : this.time * 1e3;
  }
  /**
   * The value at a time, from a renderless JS animation.
   */
  sample(t) {
    if (!this.sampler) {
      const { motionValue: n, onUpdate: s, onComplete: i, onPlay: o, onStop: r, element: a, ...c } = this.options;
      this.sampler = new se({ ...c, autoplay: !1 }), this.sampler.stop();
    }
    return this.sampler.sample(Math.max(0, t)).value;
  }
  /**
   * The value now, as WAAPI doesn't set the motion value while it runs.
   */
  liveValue() {
    const { state: t } = this;
    if (t === "running" || t === "paused")
      return this.sample(this.elapsed());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * sample a renderless JS animation twice to calculate its current
   * value, "previous" value, and therefore allow Motion to calculate
   * velocity for any subsequent animation.
   */
  updateMotionValue(t) {
    const { motionValue: n, element: s, name: i } = this.options;
    if (!n)
      return;
    if (t !== void 0) {
      n.set(t);
      return;
    }
    const { speed: o } = this, r = this.elapsed(), a = this.state === "running" && o ? Ct(0, He, r) : 0, c = this.sample(r);
    s && i && Vo(s, i, c), n.setWithVelocity(this.sample(r - a * Math.sign(o)), c, a / Math.abs(o || 1));
  }
}
const Ti = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(pt.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function mu(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function gu(e, t, n, s) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const o = e[e.length - 1], r = Ti(i, t), a = Ti(o, t);
  return !r || !a ? !1 : mu(e) || (n === "spring" || Es(n)) && s;
}
function Hn(e) {
  e.duration = 0, e.type = "keyframes";
}
const Xn = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), yu = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function vu(e) {
  for (let t = 0; t < e.length; t++)
    if (typeof e[t] == "string" && yu.test(e[t]))
      return !0;
  return !1;
}
const Io = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, s) => s && e(t[s - 1], n)), xi = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), Fo = () => !St.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function Tu(e) {
  var h;
  const { motionValue: t, name: n, repeatDelay: s, repeatType: i, damping: o, type: r, keyframes: a } = e;
  if (!n || !(Xn.has(n) || xi.has(n)))
    return !1;
  const c = (h = t == null ? void 0 : t.owner) == null ? void 0 : h.current;
  if (!(c instanceof HTMLElement) && !(c instanceof SVGElement))
    return !1;
  const { onUpdate: u, transformTemplate: l } = t.owner.getProps();
  return Fo() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Xn.has(n) || xi.has(n) && vu(a)) && (n !== "transform" || !l) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !u && !s && i !== "mirror" && o !== 0 && r !== "inertia" && !Io(e);
}
const Wt = (e, t) => t && typeof e == "number" ? t.transform(e) : e, xu = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Su = wt.length, Si = {}, Ae = (e, t, n = Wt(t, bo[e])) => (Si[e] || (Si[e] = (xu[e] || e) + "(")) + n + ")", Xe = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === (e.startsWith("scale") ? 1 : 0);
function wu(e, t, n) {
  let s = "";
  for (let o = 0; o < Su; o++) {
    const r = wt[o], a = e[r];
    if (a === void 0)
      continue;
    const c = n && (t[r] = Wt(a, Mt[r]));
    Xe(r, a) || (s += Ae(r, a, c || void 0) + " ");
  }
  const i = e.pathRotation;
  return i && (s += Ae("rotate", i)), s = s.trim(), n ? n(t, s) : s || "none";
}
const _t = /* @__PURE__ */ new WeakMap(), Au = 200, Oo = 1e-3, bu = 0.1, Pu = 1e-3, Mu = 100, wi = 100, Du = /* @__PURE__ */ new Set(["linear", "easeIn", "easeOut", "easeInOut"]), Cu = (e) => Du.has(e), Ai = /* @__PURE__ */ new WeakMap(), Vu = (e, t) => {
  let n = Ai.get(e);
  return (n == null ? void 0 : n[0]) !== t && (n = [
    t,
    "linear(" + ne(Array(t + 1)).map((s) => Se(e(s)) + " " + Se(s * 100) + "%") + ")"
  ], Ai.set(e, n)), n[1];
}, bi = (e, t) => Math.min(Au, Math.max(2, Math.ceil((t - e) / He))), de = (e, t) => Math.abs(e - t) <= Oo, wn = (e, t) => e - t, Pi = (e, t, n) => ne(Array(n + 1)).map((s) => q(e, t, s)), Be = (e) => e.motionValue.owner, Ye = (e) => _t.get(e), Mi = ({ state: e }) => e === "idle" || e === "finished", Yt = (e, t) => {
  var n;
  return e.latestValues ? e.latestValues[t] : (n = e.getValue(t)) == null ? void 0 : n.get();
}, Eu = ({ name: e, motionValue: t }) => {
  var n;
  return e && wt.includes(e) && ((n = t == null ? void 0 : t.owner) == null ? void 0 : n.current) instanceof HTMLElement && Fo() && Vs();
};
function Ru(e) {
  var i;
  const t = Be(e), { onUpdate: n, transformTemplate: s } = t.getProps();
  return (
    /**
     * A handoff from an optimised appear animation is already running
     * on its own WAAPI animation. onUpdate needs every value, every
     * frame.
     */
    !e.isHandoff && !n && !e.hasOnUpdate && /**
     * transformTemplate could output anything.
     */
    !s && e.type !== "inertia" && /**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */
    (Yt(t, "transform") || "none") === "none" && !Yt(t, "pathRotation") && /**
     * Layout animations write transform every frame.
     */
    !((i = t.projection) != null && i.isProjecting()) && /**
     * A mixer that blends these values makes them every frame. It's
     * asked last, as it's user code.
     */
    !Io(e)
  );
}
class ku {
  constructor(t, n, s, i) {
    this.element = t, this.update = n, this.makeDriver = s, this.animation = i;
  }
  get js() {
    return this.driver || (this.driver = this.makeDriver(this.update));
  }
  now() {
    return this.driver || this.makeDriver !== Ss ? this.js.now() : tt.isProcessing ? tt.timestamp : H.now();
  }
  /**
   * keepAlive is false when seeking. Seeking the WAAPI animation is
   * free, but if a seek needs a rebuild and keeps happening, the group
   * moves to the main thread.
   */
  start(t = !0) {
    const n = Ye(this.element);
    !n || n.isJS ? this.js.start(t) : n.schedule(!1, !t);
  }
  stopJS() {
    var t;
    (t = this.driver) == null || t.stop();
  }
  stop() {
    this.stopJS();
    const t = Ye(this.element);
    t && !t.isFinishing && t.release(this.animation);
  }
}
let Di;
class Lu extends se {
  constructor(t) {
    const n = Be(t).current, { driver: s = Ss } = t;
    let i;
    const o = Ru(t);
    t.driver = (c) => new ku(n, c, s, i), super(t), i = this;
    const r = this.driver;
    r && (r.animation = this), this.canAccelerate = o;
    const { stop: a } = this;
    this.stop = () => {
      this.isAccelerated() && this.sync(), a();
    };
  }
  /**
   * Each keyframe's offset, made once for the keyframes rather than on
   * every build.
   */
  offsets() {
    const { keyframes: t, times: n } = this.options;
    return n || (this.offsetsOf !== t && (this.offsetsOf = t, this.cachedOffsets = ne(t)), this.cachedOffsets);
  }
  get group() {
    return Ye(Be(this.options).current);
  }
  get js() {
    var t;
    return (t = this.driver) == null ? void 0 : t.js;
  }
  stopJS() {
    var t;
    (t = this.driver) == null || t.stopJS();
  }
  get name() {
    return this.options.name;
  }
  /**
   * When this stops moving, or, if it repeats forever, when it starts
   * repeating, and how long each repeat takes. Held (paused, or at
   * speed 0) animations never stop moving.
   */
  timing() {
    const { startTime: t, speed: n, totalDuration: s } = this, { delay: i = 0, repeatType: o } = this.options;
    return this.holdTime !== null ? [1 / 0, 0] : s === 1 / 0 ? [
      t + i / n,
      this.resolvedDuration * (o === "loop" ? 1 : 2) / n || 1
    ] : [t + (i + s) / n, 0];
  }
  /**
   * Whether this is running, or paused, on the compositor.
   */
  isAccelerated() {
    const { group: t, state: n } = this;
    return (t == null ? void 0 : t.tracks.has(this)) && !t.isJS && this.canAccelerate && (n === "running" || n === "paused");
  }
  /**
   * The value now, while this runs on the compositor and so doesn't
   * set its motion value every frame.
   */
  liveValue() {
    return this.isAccelerated() ? this.sampleAt(H.now()) : void 0;
  }
  /**
   * If this moves between two keyframes only, holding still either side
   * of them, as each value of a sequence segment does, when it starts
   * and stops moving, and its easing: as a string if WAAPI runs it
   * exactly, otherwise its function, to trace.
   */
  tween() {
    const { keyframes: t, type: n, repeat: s, delay: i = 0 } = this.options;
    let o = -1;
    if (s || n !== Rt || this.holdTime !== null)
      return;
    for (let u = 1; u < t.length; u++)
      if (t[u] !== t[u - 1]) {
        if (o >= 0)
          return;
        o = u - 1;
      }
    let { ease: r } = this.options;
    /* @__PURE__ */ ps(r) && (r = r[o]);
    const a = this.offsets(), c = (u) => this.startTime + (i + a[u] * this.totalDuration) / this.speed;
    if (o >= 0) {
      const u = /* @__PURE__ */ ms(r) ? Xt(r) : Cu(r) ? zn[r] : In(r);
      return [
        c(o),
        c(o + 1),
        typeof u == "string" || de(u(0), 0) && de(u(1), 1) ? u : void 0
      ];
    }
  }
  /**
   * The timestamps between two timestamps where this reaches a
   * keyframe or starts a repeat, where it can turn or jump.
   */
  boundaries(t, n) {
    const { startTime: s, speed: i, resolvedDuration: o, options: r } = this, { delay: a = 0, repeat: c = 0, repeatDelay: u = 0, repeatType: l, type: h } = r, f = (h || Rt) === Rt ? this.offsets() : [0, 1], d = s + a / i, p = [];
    if (this.holdTime !== null || !(o > 0))
      return p;
    for (let g = Math.max(0, Math.floor((t - d) * i / o)); g <= c; g++) {
      const m = d + g * o / i;
      if (m > n)
        break;
      for (const y of f) {
        const T = m + (g % 2 && l && l !== "loop" ? 1 - y : y) * (o - u) / i;
        T > t && T < n && p.push(T);
      }
    }
    return p;
  }
  /**
   * The value at a timestamp, as a number.
   */
  numberAt(t) {
    return parseFloat(this.sampleAt(t, !0));
  }
  /**
   * Write the current value, and velocity, to the motion value.
   */
  sync() {
    const t = H.now(), n = this.sampleAt(t, !0);
    this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(t - He, !0) : n, n, He);
  }
  play() {
    this.isStopped || ((this.group || Fu(Be(this.options))).tracks.add(this), super.play());
  }
  pause() {
    super.pause(), this.isAccelerated() && this.group.schedule(!1);
  }
  /**
   * JSAnimation finishes on its next tick, which only happens once the
   * group is on the main thread, so finish now. That includes an
   * animation that can't be accelerated but reached its end before the
   * group could move there.
   */
  complete() {
    super.complete();
    const { group: t } = this;
    t && !t.isJS && this.tick(H.now());
  }
  /**
   * Without a tick to rebase it, a held time still includes the delay,
   * so take it off here, as a JS animation does on its next tick.
   */
  get time() {
    return this.isAccelerated() ? /* @__PURE__ */ ut(Ct(0, this.totalDuration, this.at(H.now()) - (this.options.delay || 0))) : super.time;
  }
  /**
   * Calls JSAnimation's setter directly, as `super.time =` is a slow
   * path in V8 and this runs for every animation of a seeked sequence.
   */
  set time(t) {
    (Di ?? (Di = Object.getOwnPropertyDescriptor(se.prototype, "time").set)).call(this, t);
  }
  /**
   * Scroll timelines set time every frame, so run these on the main
   * thread.
   */
  attachTimeline(t) {
    var n;
    return this.canAccelerate = !1, (n = this.group) == null || n.demote(!0), super.attachTimeline(t);
  }
}
let ce;
const Iu = (e) => {
  ce || queueMicrotask(() => {
    const t = ce;
    ce = void 0, t.forEach((n) => n());
  }), (ce || (ce = [])).push(e);
};
function Fu(e) {
  const t = e.current, n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  let i = {}, o = [], r = /* @__PURE__ */ new Map(), a = [], c = !1, u = !1, l = !1, h = !1, f = -1 / 0, d, p = 1 / 0, g;
  const m = (b) => {
    for (const A of n)
      if (A.name === b)
        return !0;
  }, y = (b, A) => {
    const V = {};
    for (const D of b === void 0 ? wt : o) {
      const E = s.get(D), I = b === void 0 ? Yt(e, D) : E ? E.sampleAt(A > b && !E.timing()[1] ? A : b) : i[D];
      I !== void 0 && (V[D] = I);
    }
    return V;
  }, T = (b, A) => {
    let V = "";
    for (const D in b) {
      const E = b[D];
      (!A || !Xe(D, E)) && (V += Ae(D, E) + " ");
    }
    return (A ? V.trim() : V) || "none";
  }, x = (b, A) => T(y(b, A)), w = (b = y()) => {
    t.style.transform = T(b, !0);
  }, M = (b) => {
    b.onfinish = b.oncancel = null, b.cancel();
  }, C = (b = !0) => {
    clearTimeout(d), p = 1 / 0, g = void 0, b && w(), a.forEach(({ animation: A }) => M(A)), a = [];
  }, v = (b, A) => new Animation(new KeyframeEffect(t, b, A)), S = (b, A, V = 1 / 0) => {
    const D = { animation: b, offset: A, end: V };
    b.startTime = H.now() + A, V < 1 / 0 && (b.onfinish = () => {
      D.isDone = !0, a.some((E) => E.end === 1 / 0) && (M(b), a = a.filter((E) => E !== D)), L.schedule(!1);
    }), b.oncancel = () => a.includes(D) && L.demote(), a.push(D);
  }, R = (b, A, V) => {
    const D = (I, F) => Math.abs(b(F) - b(I)), E = D(A, V);
    for (; V - A > 0.01; ) {
      const I = (A + V) / 2;
      D(A, I) > D(I, V) ? V = I : A = I;
    }
    return D(A, V) > E / 2 ? [A, V] : [];
  }, O = (b, A, V, D) => {
    const E = bi(A, V);
    if (D.length * 4 > E)
      return;
    let I;
    for (const B of b) {
      const $ = B.numberAt(A), X = (B.numberAt((A + V) / 2) - $) / (B.numberAt(V) - $);
      if (X === X) {
        if (I === void 0)
          I = X;
        else if (!de(X, I))
          return;
      }
    }
    const F = Pi(A, V, E).concat(D).sort(wn), G = (B) => /* @__PURE__ */ kt(A, V, B);
    let U, _;
    for (const B of b) {
      const $ = B.numberAt(A), X = F.map((at) => B.numberAt(at) - $), mt = X[X.length - 1], rt = X.some((at) => Math.abs(at) * Oo > Math.abs(mt)) ? 0 : mt, It = X.map((at) => rt ? at / rt : at);
      if (rt && !U)
        U = It, _ = (at) => (B.numberAt(at) - $) / rt;
      else if (It.some((at, Re) => !de(at, rt && U[Re])))
        return;
    }
    if (!U || U.every((B, $) => de(B, G(F[$]))))
      return "linear";
    const J = [], Y = (B, $ = _(B)) => J.push(Se($) + " " + Se(G(B) * 100) + "%");
    return U.forEach((B, $) => {
      $ && Math.abs(B - U[$ - 1]) > 0.2 && R(_, F[$ - 1], F[$]).forEach((X) => Y(X)), Y(F[$], B);
    }), "linear(" + J + ")";
  }, j = (b, A, V, D) => {
    const E = [A], I = [];
    let F = V, G = A;
    for (const B of b) {
      const $ = B.tween();
      if (($ == null ? void 0 : $[2]) !== "linear") {
        const [X, mt] = B.timing(), [rt, It] = $ || [A, mt ? V : X];
        F = Math.min(F, rt), G = Math.max(G, It), I.push(B);
      }
    }
    F = Math.max(A, F), G = Math.min(V, G);
    const U = (B, $) => I.every((X) => !(Math.abs(X.numberAt((B + $) / 2) - (X.numberAt(B) + X.numberAt($)) / 2) > (X.name.startsWith("scale") ? Pu : bu))), _ = (B, $, X) => {
      if ($ - B < 1 || U(B, $))
        E.push($);
      else if (X < 4)
        _(B, (B + $) / 2, X + 1), _((B + $) / 2, $, X + 1);
      else {
        for (const mt of b)
          E.push(...R((rt) => mt.numberAt(rt), B, $));
        E.push($);
      }
    }, J = G > F ? Pi(F, G, Math.ceil((G - F) / 100)) : [];
    J.push(V);
    for (const B of D)
      J.push(B, Math.min(B + 0.01, V));
    let Y = A;
    for (const B of J.sort(wn))
      B > Y && _(Y, B, 0), Y = B;
    return E.sort(wn);
  }, N = (b) => {
    let A;
    for (const V of b) {
      const D = V.tween();
      if (!D || A && (Math.abs(D[0] - A[0]) > 1 || Math.abs(D[1] - A[1]) > 1))
        return;
      A = [
        D[0],
        D[1],
        !A || D[2] === A[2] ? D[2] : void 0
      ];
    }
    return A;
  }, W = (b, A, V, D, E = { fill: "both" }, I) => {
    const F = D ? [] : b.flatMap((Y) => Y.boundaries(A, V)), G = D || O(b, A, V, F), U = G ? [A, V] : j(b, A, V, F), _ = U.map((Y) => x(Y, I));
    let J = { transform: _ };
    return G || (J.offset = U.map((Y) => /* @__PURE__ */ kt(A, V, Y))), _.every((Y) => Y === _[0]) && (w(y(A, I)), J = null), v(J, {
      ...E,
      duration: V - A,
      easing: G || "linear"
    });
  }, Q = (b) => {
    const A = H.now() + b;
    A < p && (clearTimeout(d), p = A, d = setTimeout(() => {
      p = 1 / 0, L.schedule(!1);
    }, b));
  }, ht = (b) => {
    let A = b, V = 0, D = 0;
    const E = [], I = [], F = /* @__PURE__ */ new Set();
    s.clear(), r = /* @__PURE__ */ new Map();
    for (const U of n) {
      s.set(U.name, U);
      const [_, J] = U.timing(), Y = _ === 1 / 0;
      if (r.set(U, [U.at(b), U.speed, Y]), !Y) {
        if (U.speed < 0)
          return;
        if (J) {
          if (V) {
            const B = (_ - D) / J;
            if (Math.abs(J - V) > 1 || Math.abs(B - Math.round(B)) * V > 1)
              return;
          } else
            V = J, D = _;
          I.push(U);
        } else
          F.add(_);
        E.push(U), A = Math.max(A, _);
      }
    }
    i = {}, o = wt.filter((U) => {
      if (s.has(U))
        return !0;
      const _ = i[U] = Yt(e, U);
      return _ !== void 0 && !Xe(U, _);
    }), C(!1);
    const G = !V && N(E);
    try {
      if (A > b) {
        let U;
        if (G && G[1] > b) {
          const [_, J, Y] = G;
          if (_ - b > wi)
            return E.forEach((B) => B.sync()), Q(g = _ - b - wi), !0;
          U = typeof Y == "string" ? Y : Y ? Vu(Y, bi(_, J)) : O(E, _, J, []), U && S(W(E, _, J, U, {
            fill: "both",
            endDelay: A - J
          }), _ - b, A - _);
        }
        U || S(W(E, b, A), 0, A - b), F.forEach((_) => _ < A - 1 && S(v(null, { duration: _ - b }), 0, _ - b));
      }
      if (V) {
        const U = D + Math.floor((A - D) / V) * V;
        S(W(I, U, U + V, void 0, {
          iterations: 1 / 0,
          iterationStart: (A - U) / V,
          /**
           * It must not fill backwards over the finite part
           * that runs before it.
           */
          fill: "forwards"
        }, A), A - b);
      }
    } catch {
      return;
    }
    return a.length || C(), !0;
  }, ft = (b, A) => {
    let V, D = 0;
    for (const E of n) {
      const I = r.get(E);
      if (!I)
        return !1;
      const [F, G, U] = I, _ = E.at(b), J = E.timing()[0] === 1 / 0;
      if (U) {
        if (J && (_ === F || !a.length))
          continue;
        return !1;
      }
      const Y = (_ - F) / G, B = J ? 0 : E.speed / G;
      if (V === void 0)
        V = Y, D = B;
      else if (Math.abs(Y - V) > 1 || B !== D)
        return !1;
    }
    if (V === void 0)
      return !0;
    if (!a.length) {
      if (g === void 0 || A && D)
        return !1;
      if (D) {
        const E = (g - V) / D;
        if (E < 1)
          return !1;
        Q(E);
      }
      return !0;
    }
    for (const { offset: E, end: I, isDone: F } of a) {
      const G = V - E;
      if (I < 1 / 0 && (F ? G < I - 1 : G < 0 && (A || E <= 0) || G >= I))
        return !1;
    }
    for (const { animation: E, offset: I, isDone: F } of a) {
      if (F)
        continue;
      const G = V - I;
      D && E.updatePlaybackRate && E.playState === "running" && Math.abs(Number(E.currentTime) - G) < 20 ? E.playbackRate !== D && E.updatePlaybackRate(D) : D ? (E.playbackRate !== D && (E.playbackRate = D), E.startTime = b - G / D) : (E.startTime = null, E.currentTime = G);
    }
    return !0;
  }, Z = () => n.size ? !1 : (l = !0, Ye(t) === L && _t.delete(t), L.isJS || C(), !0), dt = () => {
    const b = H.now();
    if (L.isJS || (L.isFinishing = !0, n.forEach((D) => {
      const [E, I] = D.timing();
      D.state === "running" && D.speed > 0 && !I && E <= b + 1 && (D.complete(), i[D.name] = Yt(e, D.name), r.has(D) || (c = !0));
    }), L.isFinishing = !1), u = !1, l || (n.forEach((D) => Mi(D) && n.delete(D)), Z()))
      return;
    for (const D of n)
      if (!D.canAccelerate)
        return L.demote(!0);
    L.isJS && (L.isJS = !1, c = !0, n.forEach((D) => D.stopJS()));
    const A = c, V = h;
    if (c = h = !1, A || !ft(b, V)) {
      if (V) {
        if (b - f < Mu)
          return L.demote();
        f = b;
      }
      if (!ht(b))
        return L.demote();
    } else if (g !== void 0 && !V)
      return;
    n.forEach((D) => D.timing()[0] === 1 / 0 && D.sync());
  }, L = {
    tracks: n,
    isJS: !1,
    isFinishing: !1,
    schedule(b, A) {
      l || (c || (c = b), h || (h = !!A), u || (u = !0, tt.isProcessing ? z.render(dt, !1, !0) : Iu(dt)));
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(b) {
      Mi(b) && n.delete(b), Z() || L.schedule(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!L.isJS) {
        for (const b in i)
          if (Yt(e, b) !== i[b] && !m(b))
            return L.schedule(!0, !0);
      }
    },
    demote(b) {
      if (!(L.isJS || l))
        return n.forEach((A) => {
          A.isAccelerated() && A.sync(), b || (A.canAccelerate = !1);
        }), L.isJS = !0, r = /* @__PURE__ */ new Map(), C(), n.forEach((A) => {
          var V;
          return A.state === "running" && ((V = A.js) == null ? void 0 : V.start());
        }), !0;
    }
  };
  return _t.set(t, L), L;
}
class Ou extends Ps {
  constructor(t) {
    var c;
    super(), this.stop = () => {
      var u, l;
      this._animation && (this._animation.stop(), (u = this.stopTimeline) == null || u.call(this)), (l = this.keyframeResolver) == null || l.cancel();
    }, this.createdAt = H.now();
    const { keyframes: n, name: s, motionValue: i, element: o } = t, r = t;
    r.autoplay ?? (r.autoplay = !0), r.delay ?? (r.delay = 0), r.type ?? (r.type = "keyframes"), r.repeat ?? (r.repeat = 0), r.repeatDelay ?? (r.repeatDelay = 0), r.repeatType ?? (r.repeatType = "loop");
    const a = (o == null ? void 0 : o.KeyframeResolver) || Cs;
    this.keyframeResolver = new a(n, (u, l, h) => this.onKeyframesResolved(u, l, r, !h), s, i, o), (c = this.keyframeResolver) == null || c.scheduleResolve();
  }
  onKeyframesResolved(t, n, s, i) {
    var m, y;
    this.keyframeResolver = void 0;
    const { name: o, type: r, velocity: a, delay: c, isHandoff: u, onUpdate: l } = s;
    this.resolvedAt = H.now();
    const h = gu(t, o, r, a);
    h || ((St.instantAnimations || !c) && (l == null || l(xe(t, s, n))), t[0] = t[t.length - 1], Hn(s), s.repeat = 0);
    const { onComplete: f } = s;
    s.finalKeyframe = n, s.keyframes = t, s.onComplete = () => {
      f == null || f(), this.notifyFinished();
    };
    const d = h && !u && Tu(s), p = !d && Eu(s);
    i && (d || p || this.resolvedAt !== this.createdAt) && (s.startTime ?? (s.startTime = So(this.createdAt, this.resolvedAt)));
    let g;
    if (d) {
      s.element = (y = (m = s.motionValue) == null ? void 0 : m.owner) == null ? void 0 : y.current;
      try {
        g = new pu(s);
      } catch {
        g = new se(s);
      }
    } else p ? g = new Lu(s) : g = new se(s);
    this.pendingTimeline && (this.stopTimeline = g.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = g;
  }
  get finished() {
    return this._animation ? this._animation.finished : super.finished;
  }
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
  /**
   * The value now, if the animation runs on the compositor.
   */
  liveValue() {
    var t, n;
    return (n = (t = this._animation) == null ? void 0 : t.liveValue) == null ? void 0 : n.call(t);
  }
  get animation() {
    var t;
    return this._animation || ((t = this.keyframeResolver) == null || t.resume(), ou()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var t, n;
    (t = this._animation) == null || t.cancel(), (n = this.keyframeResolver) == null || n.cancel();
  }
}
class Bu {
  constructor(t) {
    this.stop = () => {
      for (const n of this.animations)
        n.stop();
    }, this.animations = t.filter(Boolean);
  }
  get finished() {
    return Promise.all(this.animations.map((t) => t.finished));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(t) {
    return this.animations[0][t];
  }
  attachTimeline(t) {
    const n = this.animations.map((s) => s.attachTimeline(t));
    return () => {
      n.forEach((s, i) => {
        s && s(), this.animations[i].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  /**
   * Setters and methods name the property directly, rather than through
   * a shared helper, so each call site stays monomorphic. Sequences
   * call these on every animation, many times a second.
   */
  set time(t) {
    for (const n of this.animations)
      n.time = t;
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(t) {
    for (const n of this.animations)
      n.speed = t;
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return Ci(this.animations, "duration");
  }
  get iterationDuration() {
    return Ci(this.animations, "iterationDuration");
  }
  play() {
    for (const t of this.animations)
      t.play();
  }
  pause() {
    for (const t of this.animations)
      t.pause();
  }
  cancel() {
    for (const t of this.animations)
      t.cancel();
  }
  complete() {
    for (const t of this.animations)
      t.complete();
  }
}
function Ci(e, t) {
  let n = 0;
  for (let s = 0; s < e.length; s++) {
    const i = e[s][t];
    i !== null && i > n && (n = i);
  }
  return n;
}
class Vi extends Bu {
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
}
function Bo(e, t, n, s = 0, i = 1) {
  const o = Array.from(e).sort((u, l) => u.sortNodePosition(l)).indexOf(t), r = e.size, a = (r - 1) * s;
  return typeof n == "function" ? n(o, r) : i === 1 ? o * s : a - o * s;
}
const Ei = 30, ju = (e) => !isNaN(parseFloat(e));
class pe {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(t, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      const i = H.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && (this.dirty(), this.dependents))
        for (const o of this.dependents)
          o.dirty();
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = H.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = ju(this.current));
  }
  setPrevFrameValue(t = this.current) {
    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    var s;
    return t === "change" ? this.onChangeSubscribe(n) : ((s = this.events)[t] || (s[t] = new $e())).add(n);
  }
  onChangeSubscribe(t) {
    const { events: n } = this;
    return !n.change && !this.changeSubscriber ? this.changeSubscriber = t : (n.change || (n.change = new $e(), n.change.add(this.changeSubscriber), this.changeSubscriber = void 0), n.change.add(t)), () => {
      var s;
      this.changeSubscriber === t ? this.changeSubscriber = void 0 : (s = n.change) == null || s.remove(t), this.stopIfUnobserved();
    };
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    z.read(() => {
      var t;
      !this.changeSubscriber && !((t = this.events.change) != null && t.getSize()) && this.stop();
    });
  }
  clearListeners() {
    this.changeSubscriber = void 0;
    for (const t in this.events)
      this.events[t].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(t, n) {
    this.passiveEffect = t, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(t) {
    this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t);
  }
  setWithVelocity(t, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(t, n = !0) {
    var s;
    n && (this.updatedAt = H.now(), this.stop()), this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, (s = this.stopPassiveEffect) == null || s.call(this);
  }
  dirty() {
    var s;
    const { current: t, changeSubscriber: n } = this;
    n ? n(t) : (s = this.events.change) == null || s.notify(t);
  }
  addDependent(t) {
    (this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(t);
  }
  removeDependent(t) {
    var n;
    (n = this.dependents) == null || n.delete(t);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    var n, s;
    const t = (s = (n = this.animation) == null ? void 0 : n.liveValue) == null ? void 0 : s.call(n);
    return t === void 0 ? this.current : t;
  }
  /**
   * The value as last set. Unlike get(), this doesn't read an animation
   * running on the compositor, which renders the value itself.
   */
  getCurrent() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const t = H.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Ei)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Ei);
    return /* @__PURE__ */ Yr(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(t) {
    return new Promise((n) => this.run(t, n));
  }
  /**
   * As start(), without making a promise, for animations started
   * internally, which complete through their own controls.
   */
  run(t, n) {
    var o;
    this.stop(), this.hasAnimated = !0;
    let s = !1, i;
    i = t(() => {
      var r;
      s = !0, (r = this.events.animationComplete) == null || r.notify(), this.animation === i && (this.animation = void 0), n == null || n();
    }), s || (this.animation = i), (o = this.events.animationStart) == null || o.notify();
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    var t;
    this.animation && (this.animation.stop(), (t = this.events.animationCancel) == null || t.notify()), this.animation = void 0;
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var t, n, s;
    (t = this.dependents) == null || t.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), (s = this.stopPassiveEffect) == null || s.call(this);
  }
}
function Dt(e, t) {
  return new pe(e, t);
}
function Rs(e, t) {
  const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
  return n !== e ? Xr(n, e) : n;
}
const Nu = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, Uu = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), Wu = {
  type: "keyframes",
  duration: 0.8
}, _u = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, Ku = (e, { keyframes: t }) => t.length > 2 ? Wu : lt.has(e) ? e.startsWith("scale") ? Uu(t[1]) : Nu : _u, $u = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
  "out",
  "mixer"
]);
function Gu(e) {
  for (const t in e)
    if (!$u.has(t))
      return !0;
  return !1;
}
const an = (e, t, n, s = {}, i, o) => (r) => {
  const a = Rs(s, e) || {}, c = a.delay || s.delay || 0;
  let { elapsed: u = 0 } = s;
  u = u - /* @__PURE__ */ it(c);
  const l = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: t.getVelocity(),
    ...a,
    delay: -u,
    onUpdate: (f) => {
      t.set(f), a.onUpdate && a.onUpdate(f);
    },
    onComplete: () => {
      r(), a.onComplete && a.onComplete();
    },
    name: e,
    motionValue: t,
    element: o ? void 0 : i,
    hasOnUpdate: !!a.onUpdate
  };
  Gu(a) || Object.assign(l, Ku(e, l)), l.duration && (l.duration = /* @__PURE__ */ it(l.duration)), l.repeatDelay && (l.repeatDelay = /* @__PURE__ */ it(l.repeatDelay)), l.from !== void 0 && (l.keyframes[0] = l.from);
  let h = !1;
  if ((l.type === !1 || l.duration === 0 && !l.repeatDelay) && (Hn(l), l.delay === 0 && (h = !0)), (St.instantAnimations || St.skipAnimations || i != null && i.shouldSkipAnimations || a.skipAnimations) && (h = !0, Hn(l), l.delay = 0), l.allowFlatten = !a.type && !a.ease, h && !o && t.get() !== void 0) {
    const f = xe(l.keyframes, a);
    if (f !== void 0) {
      z.update(() => {
        l.onUpdate(f), l.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new se(l) : new Ou(l);
}, zu = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function Hu(e) {
  const t = zu.exec(e);
  if (!t)
    return [,];
  const [, n, s, i] = t;
  return [`--${n ?? s}`, i];
}
function ks(e, t, n = 1) {
  const [s, i] = Hu(e);
  if (!s)
    return;
  const o = window.getComputedStyle(t).getPropertyValue(s);
  if (o) {
    const r = o.trim();
    return as(r) ? parseFloat(r) : r;
  }
  return on(i) ? ks(i, t, n + 1) : i;
}
function Xu(e) {
  const t = [{}, {}];
  return e == null || e.values.forEach((n, s) => {
    t[0][s] = n.get(), t[1][s] = n.getVelocity();
  }), t;
}
function jo(e, t, n, s) {
  const i = (o) => typeof o == "function" ? o(n !== void 0 ? n : e.custom, ...Xu(s)) : o;
  return t = i(t), typeof t == "string" && (t = e.variants && e.variants[t]), i(t);
}
function Nt(e, t, n) {
  return jo(e.getProps(), t, n, e);
}
const No = (e, t) => {
  var n;
  return t === "exit" ? (n = e.presenceContext) == null ? void 0 : n.custom : void 0;
}, Ls = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...wt
]), Yu = (e) => Array.isArray(e);
function qu(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Dt(n));
}
function Zu(e) {
  return Yu(e) ? e[e.length - 1] || 0 : e;
}
function Ju(e, t) {
  const n = Nt(e, t);
  let { transitionEnd: s = {}, transition: i = {}, ...o } = n || {};
  o = { ...o, ...s };
  for (const r in o) {
    const a = Zu(o[r]);
    qu(e, r, a);
  }
}
const st = (e) => !!(e && e.getVelocity);
function Qu(e) {
  return !!(st(e) && e.add);
}
function Yn(e, t) {
  const n = e.getValue("willChange");
  if (Qu(n))
    return n.add(t);
  if (!n && St.WillChange) {
    const s = new St.WillChange("auto");
    e.addValue("willChange", s), s.add(t);
  }
}
const Uo = "data-framer-appear-id";
function Wo(e) {
  return e.props[Uo];
}
const tl = typeof window < "u";
function el({ protectedKeys: e, needsAnimating: t }, n) {
  const s = n in e && !t[n];
  return t[n] = !1, s;
}
function _o(e, t, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  var p, g;
  let { transition: o, transitionEnd: r, ...a } = t;
  const c = e.getDefaultTransition();
  o = o ? Xr(o, c) : c;
  const u = o == null ? void 0 : o.reduceMotion, l = o == null ? void 0 : o.skipAnimations;
  s && (o = s);
  const h = [], f = i && ((p = e.animationState) == null ? void 0 : p.getState()[i]), d = o == null ? void 0 : o.path;
  d && (d.animateValues ? d.animateValues((m) => e.getValue(m, e.latestValues[m] ?? 0), a, o, n, h) : (g = d.animateVisualElement) == null || g.call(d, e, a, o, n, h));
  for (const m in a) {
    const y = e.getValue(m, e.latestValues[m] ?? null), T = a[m];
    if (T === void 0 || f && el(f, m))
      continue;
    const x = {
      delay: n,
      ...Rs((f == null ? void 0 : f.out[m]) || o || {}, m)
    };
    l && (x.skipAnimations = !0);
    const w = y.get();
    if (w !== void 0 && !y.isAnimating() && !Array.isArray(T) && T === w && !x.velocity) {
      z.update(() => y.set(T));
      continue;
    }
    let M = !1;
    if (tl && window.MotionHandoffAnimation) {
      const S = Wo(e);
      if (S) {
        const R = window.MotionHandoffAnimation(S, m, z);
        R !== null && (x.startTime = R, M = !0);
      }
    }
    Yn(e, m);
    const C = u ?? e.shouldReduceMotion;
    y.run(an(m, y, T, C && Ls.has(m) ? { type: !1 } : x, e, M));
    const v = y.animation;
    v && h.push(v);
  }
  if (r) {
    const m = () => z.update(() => {
      r && Ju(e, r);
    });
    h.length ? Promise.all(h).then(m) : m();
  }
  return h;
}
function qn(e, t, n = {}) {
  const s = Nt(e, t, No(e, n.type)), i = n.transitionOverride || ((s == null ? void 0 : s.transition) ?? (e.getDefaultTransition() || {})), o = () => Promise.all(s ? _o(e, s, n) : []), r = (c = 0) => {
    const { variantChildren: u } = e, { delayChildren: l = 0, staggerChildren: h, staggerDirection: f } = i, d = [];
    return u == null || u.forEach((p) => {
      p.notify("AnimationStart", t), d.push(qn(p, t, {
        ...n,
        delay: c + (typeof l == "function" ? 0 : l) + Bo(u, p, l, h, f)
      }).then(() => p.notify("AnimationComplete", t)));
    }), Promise.all(d);
  }, { when: a } = i;
  return a ? a === "beforeChildren" ? o().then(() => r()) : r().then(o) : Promise.all([o(), r(n.delay)]);
}
function nl(e, t, n = {}) {
  return e.notify("AnimationStart", t), (Array.isArray(t) ? Promise.all(t.map((i) => qn(e, i, n))) : typeof t == "string" ? qn(e, t, n) : Promise.all(_o(e, Nt(e, t, n.custom), n))).then(() => {
    e.notify("AnimationComplete", t);
  });
}
const sl = {
  test: (e) => e === "auto",
  parse: (e) => e
}, il = (e) => (t) => t.test(e), rl = [re, k, bt, Pt, nc, ec, sl], Ri = (e) => rl.find(il(e));
function ol(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || us(e) : !0;
}
const al = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function cl(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const o = e[s];
    typeof o == "string" && !al.has(o) && cc(o) && (i = e[s]), s++;
  }
  if (i && n)
    for (const o of t)
      e[o] !== i && (e[o] = Ms(n, i));
}
class Ko extends Cs {
  /**
   * Passes isAsync to the base constructor rather than setting it as a
   * class field, which would compile to a constructor that spreads
   * `arguments` into super(). That spread is slow in the interpreter,
   * and animate() constructs one resolver per value.
   */
  constructor(t, n, s, i, o) {
    super(t, n, s, i, o, !0);
  }
  /**
   * Keyframes that don't need reading from the DOM, or measuring,
   * resolve straight away rather than in the frame loop's batched read.
   */
  scheduleResolve() {
    if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
      return this.complete();
    super.scheduleResolve();
  }
  canReadNow() {
    const { unresolvedKeyframes: t, element: n, motionValue: s } = this, i = t[0] ?? (s == null ? void 0 : s.get());
    if (!(n != null && n.current) || i === void 0)
      return !1;
    for (let o = 0; o < t.length; o++)
      if (dn(o ? t[o] : i))
        return !1;
    return !0;
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: s } = this;
    if (!(n != null && n.current))
      return;
    super.readKeyframes();
    for (let l = 0; l < t.length; l++) {
      let h = t[l];
      if (typeof h == "string" && (h = h.trim(), on(h))) {
        const f = ks(h, n.current);
        f !== void 0 && (t[l] = f), l === t.length - 1 && (this.finalKeyframe = h);
      }
    }
    if (this.resolveNoneKeyframes(), !Ls.has(s) || t.length !== 2)
      return;
    const [i, o] = t;
    if (typeof i == "number" && typeof o == "number")
      return;
    const r = Ri(i), a = Ri(o), c = dn(i), u = dn(o);
    if (c !== u && Sn[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (r !== a)
      if (mi(r) && mi(a))
        for (let l = 0; l < t.length; l++) {
          const h = t[l];
          typeof h == "string" && (t[l] = parseFloat(h));
        }
      else Sn[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, s = [];
    for (let i = 0; i < t.length; i++)
      (t[i] === null || ol(t[i])) && s.push(i);
    s.length && cl(t, s, n);
  }
  measure() {
    const { element: t, name: n } = this;
    return Sn[n](window.getComputedStyle(t.current), () => t.measureViewportBox());
  }
  measureInitialState() {
    var o;
    const { element: t, unresolvedKeyframes: n, name: s } = this;
    if (!(t != null && t.current))
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), n[0] = this.measuredOrigin;
    const i = n[n.length - 1];
    i !== void 0 && ((o = this.motionValue) == null || o.jump(i, !1));
  }
  measureEndState() {
    var o;
    const { element: t, unresolvedKeyframes: n } = this;
    if (!(t != null && t.current))
      return;
    (o = this.motionValue) == null || o.jump(this.measuredOrigin, !1);
    const s = n.length - 1, i = n[s];
    n[s] = this.measure(), i !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = i), this.resolveNoneKeyframes();
  }
}
const Is = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
], Fs = [];
function ul(e) {
  $o(e), Fs.unshift(e);
}
function $o(e) {
  Ut(Fs, e);
}
function ll(e) {
  return Fs.find((t) => t.test(e));
}
function Go(e, t, n = {}, s) {
  const i = [], { velocity: o, path: r } = n, a = n.reduceMotion ?? (s == null ? void 0 : s.shouldReduceMotion);
  r != null && r.animateValues && s && (t = { ...t }, r.animateValues(e, t, n, 0, i));
  for (const u in t) {
    if (u === "transition" || u === "transitionEnd")
      continue;
    const l = t[u];
    if (l === void 0)
      continue;
    const h = e(u), f = h.get();
    if (f !== void 0 && !h.isAnimating() && !Array.isArray(l) && l === f && !o) {
      z.update(() => h.set(l));
      continue;
    }
    h.run(an(u, h, l, a && Ls.has(u) ? { type: !1 } : n, s)), h.animation && i.push(h.animation);
  }
  const { transitionEnd: c } = t;
  if (c) {
    const u = () => z.update(() => {
      for (const l in c)
        e(l).set(c[l]);
    });
    i.length ? Promise.all(i).then(u) : u();
  }
  return i;
}
function zo(e, t, n, s, i) {
  let o, r = !1;
  const a = Go((c) => {
    let u = (o == null ? void 0 : o[c]) ?? e.get(t, c);
    if (!u) {
      let l;
      if (!i) {
        const h = n[c];
        l = hl(h) ?? e.read(t, c, h);
      }
      u = Dt(l, { owner: i }), r ? e(t, { [c]: u }) : (o || (o = {}))[c] = u;
    }
    return u;
  }, n, s, i);
  return r = !0, o && e(t, o), a;
}
function hl(e) {
  const t = Array.isArray(e) ? e[0] : void 0;
  return t === null ? void 0 : t;
}
function Qt(e) {
  return cs(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
function oe(e) {
  return cs(e) && "ownerSVGElement" in e;
}
const At = {};
function Os(e) {
  var t;
  return (t = At.current) == null || t.add(e), e;
}
const Bs = (e) => At.current ? At.current.bind(e) : e;
function js(e, t, n) {
  var s;
  if (e == null)
    return [];
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    const i = t ? t.current : ((s = At.current) == null ? void 0 : s.root) || document, o = (n == null ? void 0 : n[e]) ?? i.querySelectorAll(e);
    return o ? Array.from(o) : [];
  }
  return Array.from(e).filter((i) => i != null);
}
class fl {
  /**
   * @param step - The frameloop step renders are scheduled in. Defaults
   * to `frame.render`. Effects that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   */
  constructor(t = z.render) {
    this.step = t, this.values = /* @__PURE__ */ new Map(), this.pending = [], this.numPending = 0, this.flush = () => {
      const { pending: n, numPending: s } = this;
      this.numPending = 0;
      for (let i = 0; i < s; i++)
        n[i]();
    };
  }
  /**
   * @param render - Writes the value to the subject. Renders read the
   * motion value directly rather than a cached copy, so there is one
   * place a value lives.
   * @param computed - A value already in this state (e.g. `transform`)
   * whose render should run whenever `value` changes.
   */
  set(t, n, s, i) {
    var c;
    if ((c = this.values.get(t)) == null || c.onRemove(), i)
      for (const u of this.values.values())
        u.value === i && (s = u.render);
    const o = () => s && this.schedule(s);
    n.get() !== void 0 && o();
    const r = n.on("change", o), a = () => {
      var u;
      r(), s && !i && this.cancel(s), ((u = this.values.get(t)) == null ? void 0 : u.onRemove) === a && this.values.delete(t);
    };
    return this.values.set(t, {
      value: n,
      render: i ? void 0 : s,
      onRemove: a
    }), a;
  }
  get(t) {
    var n;
    return (n = this.values.get(t)) == null ? void 0 : n.value;
  }
  /**
   * Detach every value from this state and return them, so another
   * renderer can take them over. The state stays cached by its effect,
   * so the bound transforms are reset too rather than leaking into
   * values bound later.
   */
  release() {
    const t = /* @__PURE__ */ new Map();
    return this.values.forEach((n, s) => {
      t.set(s, n.value), n.onRemove();
    }), this.transformKeys = this.transformValues = void 0, t;
  }
  schedule(t) {
    const { pending: n, numPending: s } = this;
    for (let i = 0; i < s; i++)
      if (n[i] === t)
        return;
    s || this.step(this.flush), n[this.numPending++] = t;
  }
  cancel(t) {
    const { pending: n } = this;
    for (let s = 0; s < this.numPending; s++)
      if (n[s] === t) {
        n[s] = n[--this.numPending];
        return;
      }
  }
}
function Ns(e, { step: t, ...n } = {}) {
  const s = /* @__PURE__ */ new WeakMap();
  return Object.assign((o, r) => {
    const a = s.get(o) ?? new fl(t);
    s.set(o, a);
    const c = [];
    for (const u in r) {
      const l = r[u], h = e(o, a, u, l);
      c.push(h);
    }
    return () => {
      for (const u of c)
        u();
    };
  }, n, {
    get: (o, r) => {
      var a;
      return (a = s.get(o)) == null ? void 0 : a.get(r);
    },
    flush: (o) => {
      var r;
      return (r = s.get(o)) == null ? void 0 : r.flush();
    },
    state: (o) => s.get(o)
  });
}
function dl(e) {
  var o;
  let t = "";
  const { transformKeys: n = [], transformValues: s = {} } = e;
  for (let r = 0; r < n.length; r++) {
    const a = n[r], c = s[a].getCurrent();
    c !== void 0 && (Xe(a, c) || (t += (t && " ") + Ae(a, c)));
  }
  const i = (o = e.get("pathRotation")) == null ? void 0 : o.get();
  return i && (t += (t && " ") + Ae("rotate", i)), t || "none";
}
const Ho = /* @__PURE__ */ new Set(["originX", "originY", "originZ"]), An = (e, t) => {
  var n;
  return Wt((n = e.get(t)) == null ? void 0 : n.get(), Mt[t]);
}, Us = (e, t, n, s) => {
  let i, o;
  if (lt.has(n)) {
    if (n !== "pathRotation") {
      const r = t.transformKeys ?? (t.transformKeys = []);
      (t.transformValues ?? (t.transformValues = {}))[n] = s, r.includes(n) || (r.push(n), r.sort((a, c) => wt.indexOf(a) - wt.indexOf(c)));
    }
    t.get("transform") || (!Qt(e) && !t.get("transformBox") && Us(e, t, "transformBox", new pe("fill-box")), t.set("transform", new pe("none"), () => {
      var r;
      (r = _t.get(e)) == null || r.check(), e.style.transform = dl(t);
    })), o = t.get("transform");
  } else Ho.has(n) ? (t.get("transformOrigin") || t.set("transformOrigin", new pe(""), () => {
    const r = An(t, "originX") ?? "50%", a = An(t, "originY") ?? "50%", c = An(t, "originZ") ?? 0;
    e.style.transformOrigin = `${r} ${a} ${c}`;
  }), o = t.get("transformOrigin")) : Ee(n) ? i = () => {
    e.style.setProperty(n, s.getCurrent());
  } : i = () => {
    e.style[n] = Wt(s.getCurrent(), Mt[n]);
  };
  return t.set(n, s, i, o);
}, pl = (e) => Qt(e) || oe(e), Xo = (e, t) => {
  if (lt.has(t))
    return Mo(e, t);
  const n = getComputedStyle(e), s = Ee(t) ? n.getPropertyValue(t) : n[t];
  return typeof s == "string" && s.trim() || 0;
}, ml = /* @__PURE__ */ Ns(Us, {
  test: pl,
  read: Xo
});
function be(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
function Ws(e, t, n) {
  const { style: s, vars: i, transformOrigin: o } = e;
  let r = !1, a = !1;
  for (const c in t) {
    const u = t[c];
    if (lt.has(c)) {
      r = !0;
      continue;
    } else if (io(c)) {
      i[c] = u;
      continue;
    } else {
      const l = Wt(u, Mt[c]);
      c.startsWith("origin") ? (a = !0, o[c] = l) : s[c] = l;
    }
  }
  if (t.transform || (r || n ? s.transform = wu(t, e.transform, n) : s.transform && (s.transform = "none")), a) {
    const { originX: c = "50%", originY: u = "50%", originZ: l = 0 } = o;
    s.transformOrigin = `${c} ${u} ${l}`;
  }
}
const gl = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, yl = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function vl(e, t, n = 1, s = 0, i = !0) {
  e.pathLength = 1;
  const o = i ? gl : yl;
  e[o.offset] = `${-s}`, e[o.array] = `${t} ${n}`;
}
const _s = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function Yo(e, {
  attrX: t,
  attrY: n,
  attrScale: s,
  pathLength: i,
  pathSpacing: o = 1,
  pathOffset: r = 0,
  // This is object creation, which we try to avoid per-frame.
  ...a
}, c, u, l) {
  if (Ws(e, a, u), c) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: h, style: f } = e;
  for (const d of _s)
    h[d] !== void 0 && (f[d] = h[d], delete h[d]);
  (f.transform || h.transformOrigin) && (f.transformOrigin = h.transformOrigin ?? "50% 50%", delete h.transformOrigin), f.transform && (f.transformBox = (l == null ? void 0 : l.transformBox) ?? "fill-box", delete h.transformBox), t !== void 0 && (h.x = t), n !== void 0 && (h.y = n), s !== void 0 && (h.scale = s), i !== void 0 && vl(h, i, o, r, !1);
}
function Tl(e, t) {
  if (!(t in e))
    return !1;
  const n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
  return n && typeof n.set == "function";
}
const ki = (e, t, n, s, i = n) => {
  const o = Tl(e, i);
  !o && (i.startsWith("data") || i.startsWith("aria")) && (i = be(i));
  const r = Mt[n] || Mt[i], a = o ? () => {
    e[i] = Wt(s.get(), Mt[n]);
  } : () => {
    const c = Wt(s.get(), r);
    c == null ? e.removeAttribute(i) : e.setAttribute(i, String(c));
  };
  return t.set(n, s, a);
};
function xl(e, t, n, s) {
  return z.render(() => e.setAttribute("pathLength", "1")), n === "pathOffset" ? t.set(n, s, () => {
    const i = s.get();
    e.setAttribute("stroke-dashoffset", `${-i}`);
  }) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new pe("1 1"), () => {
    var r, a;
    const i = ((r = t.get("pathLength")) == null ? void 0 : r.get()) ?? 1, o = (a = t.get("pathSpacing")) == null ? void 0 : a.get();
    e.setAttribute("stroke-dasharray", `${i} ${o ?? 1 - Number(i)}`);
  }), t.set(n, s, void 0, t.get("stroke-dasharray")));
}
const Sl = (e, t, n, s) => n.startsWith("path") && !lt.has(n) ? xl(e, t, n, s) : n.startsWith("attr") ? ki(e, t, n, s, qo(n)) : n === "d" ? t.set(n, s, () => {
  var r;
  const o = (r = s.get()) == null ? void 0 : r.replace(/path\(|["')]/g, "");
  o === void 0 ? e.removeAttribute(n) : e.setAttribute(n, o);
}) : (lt.has(n) || Ho.has(n) || Ee(n) || n in e.style ? Us : ki)(e, t, n, s), wl = (e, t) => {
  var n;
  return lt.has(t) ? ((n = Mt[t]) == null ? void 0 : n.default) || 0 : Ee(t) || _s.includes(t) ? Xo(e, t) || e.getAttribute(be(t)) || 0 : (t = qo(t), e.getAttribute(be(t)) ?? e.getAttribute(t) ?? void 0);
}, Al = /* @__PURE__ */ Ns(Sl, {
  test: oe,
  read: wl
});
function qo(e) {
  return e.replace(/^attr([A-Z])/, (t, n) => n.toLowerCase());
}
function Zo({ top: e, left: t, right: n, bottom: s }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: s }
  };
}
function bl({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function Pl(e, t) {
  if (!t)
    return e;
  const n = t({ x: e.left, y: e.top }), s = t({ x: e.right, y: e.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: s.y,
    right: s.x
  };
}
function bn(e) {
  return e === void 0 || e === 1;
}
function Zn({ scale: e, scaleX: t, scaleY: n }) {
  return !bn(e) || !bn(t) || !bn(n);
}
const ie = [
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skewX",
  "skewY"
];
function Ft(e) {
  return Zn(e) || Qo(e) || Jo(e);
}
function Jo(e) {
  return e.z || e.rotate || e.rotateX || e.rotateY || e.rotateZ || e.skewX || e.skewY;
}
function Qo(e) {
  return Li(e.x) || Li(e.y);
}
function Li(e) {
  return e && e !== "0%";
}
function qe(e, t, n) {
  const s = e - n, i = t * s;
  return n + i;
}
function Ii(e, t, n, s, i) {
  return i !== void 0 && (e = qe(e, i, s)), qe(e, n, s) + t;
}
function Jn(e, t = 0, n = 1, s, i) {
  e.min = Ii(e.min, t, n, s, i), e.max = Ii(e.max, t, n, s, i);
}
function ta(e, { x: t, y: n }) {
  Jn(e.x, t.translate, t.scale, t.originPoint), Jn(e.y, n.translate, n.scale, n.originPoint);
}
const Fi = 0.999999999999, Oi = 1.0000000000001;
function Ml(e, t, n, s = !1) {
  var a, c, u, l;
  const i = n.length;
  if (!i)
    return;
  t.x = t.y = 1;
  let o, r;
  for (let h = 0; h < i; h++)
    o = n[h], r = o.projectionDelta, ((c = (a = o.options.visualElement) == null ? void 0 : a.props.style) == null ? void 0 : c.display) !== "contents" && (s === !0 && o.options.layoutScroll && o.scroll && o !== o.root && (Tt(e.x, -o.scroll.offset.x), Tt(e.y, -o.scroll.offset.y)), r && (t.x *= r.x.scale, t.y *= r.y.scale, ta(e, r)), s && (((u = s.path) == null ? void 0 : u[h]) || s) !== o && Ft(o.latestValues) && je(e, o.latestValues, (l = o.layout) == null ? void 0 : l.layoutBox));
  t.x < Oi && t.x > Fi && (t.x = 1), t.y < Oi && t.y > Fi && (t.y = 1);
}
function Tt(e, t) {
  e.min += t, e.max += t;
}
function Bi(e, t, n, s, i = 0.5) {
  const o = q(e.min, e.max, i);
  Jn(e, t, n, o, s);
}
function ji(e, t) {
  return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
function je(e, t, n) {
  const s = n ?? e;
  Bi(e.x, ji(t.x, s.x), t.scaleX, t.scale, t.originX), Bi(e.y, ji(t.y, s.y), t.scaleY, t.scale, t.originY);
}
function Ks(e, t) {
  return Zo(Pl(e.getBoundingClientRect(), t));
}
function Dl(e, t, n) {
  const s = Ks(e, n), { scroll: i } = t;
  return i && (Tt(s.x, i.offset.x), Tt(s.y, i.offset.y)), s;
}
const Cl = () => {
  var e, t;
  return {
    x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
    y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
  };
}, Vl = {}, El = (e) => oe(e) ? Al : ml;
class Rl {
  constructor(t, n) {
    this.effect = t, this.current = n, this.KeyframeResolver = Ko;
  }
  getValue(t) {
    return this.effect.get(this.current, t);
  }
  readValue(t, n) {
    return this.effect.read(this.current, t, n);
  }
  render() {
    this.effect.flush(this.current);
  }
  measureViewportBox() {
    return Ks(this.current);
  }
  getProps() {
    return Vl;
  }
}
function kl(e, t, n, s) {
  var o;
  if ((o = At.current) == null || o.track(e), s)
    return Go((r) => s.getValue(r, null), t, n, s);
  const i = El(e);
  return zo(i, e, t, n, new Rl(i, e));
}
const Ll = /* @__PURE__ */ Ns((e, t, n, s) => t.set(n, s, () => {
  e[n] = s.get();
}), {
  test: (e) => cs(e),
  read: (e, t) => {
    const n = e[t];
    return typeof n == "string" || typeof n == "number" ? n : void 0;
  }
}), { schedule: Pe } = /* @__PURE__ */ ho(queueMicrotask, !1);
function $s(e, t, n) {
  const s = st(e) ? e : Dt(e);
  return s.run(an("", s, t, n)), s.animation;
}
const fe = {};
function Il(e, t) {
  const n = H.now();
  e = Bs(e);
  const s = ({ timestamp: i }) => {
    const o = i - n;
    o >= t && (ct(s), e(o - t));
  };
  return z.setup(s, !0), Os(() => ct(s));
}
function Fl(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function Ol(e) {
  return oe(e) && e.tagName === "svg";
}
function Ne(e) {
  return st(e) ? e.get() : e;
}
const Ni = (e) => typeof e == "number" ? e : parseFloat(e), Bl = Is.length, Ui = (e) => typeof e == "number" || k.test(e);
function jl(e, t, n, s, i, o) {
  i ? (e.opacity = q(0, n.opacity ?? 1, Nl(s)), e.opacityExit = q(t.opacity ?? 1, 0, Ul(s))) : o && (e.opacity = q(t.opacity ?? 1, n.opacity ?? 1, s));
  for (let r = 0; r < Bl; r++) {
    const a = Is[r];
    let c = Wi(t, a), u = Wi(n, a);
    if (c === void 0 && u === void 0)
      continue;
    c || (c = 0), u || (u = 0), c === 0 || u === 0 || Ui(c) === Ui(u) ? (e[a] = Math.max(q(Ni(c), Ni(u), s), 0), (bt.test(u) || bt.test(c)) && (e[a] += "%")) : e[a] = u;
  }
  for (let r = 0; r < ie.length; r++) {
    const a = ie[r];
    (t[a] || n[a]) && (e[a] = q(t[a] || 0, n[a] || 0, s));
  }
}
function Wi(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const Nl = /* @__PURE__ */ ea(0, 0.5, to), Ul = /* @__PURE__ */ ea(0.5, 0.95, xt);
function ea(e, t, n) {
  return (s) => s < e ? 0 : s > t ? 1 : n(/* @__PURE__ */ kt(e, t, s));
}
function Qn(e, t) {
  e.min = t.min, e.max = t.max;
}
function gt(e, t) {
  Qn(e.x, t.x), Qn(e.y, t.y);
}
function _i(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
const na = 1e-4, Wl = 1 - na, _l = 1 + na, sa = 0.01, Kl = 0 - sa, $l = 0 + sa;
function ot(e) {
  return e.max - e.min;
}
function Gl(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Ki(e, t, n, s = 0.5) {
  e.origin = s, e.originPoint = q(t.min, t.max, e.origin), e.scale = ot(n) / ot(t), e.translate = q(n.min, n.max, e.origin) - e.originPoint, (e.scale >= Wl && e.scale <= _l || isNaN(e.scale)) && (e.scale = 1), (e.translate >= Kl && e.translate <= $l || isNaN(e.translate)) && (e.translate = 0);
}
function Ze(e, t, n, s) {
  Ki(e.x, t.x, n.x, s == null ? void 0 : s.originX), Ki(e.y, t.y, n.y, s == null ? void 0 : s.originY);
}
function $i(e, t, n, s = 0) {
  const i = s ? q(n.min, n.max, s) : n.min;
  e.min = i + t.min, e.max = e.min + ot(t);
}
function zl(e, t, n, s) {
  $i(e.x, t.x, n.x, s == null ? void 0 : s.x), $i(e.y, t.y, n.y, s == null ? void 0 : s.y);
}
function Gi(e, t, n, s = 0) {
  const i = s ? q(n.min, n.max, s) : n.min;
  e.min = t.min - i, e.max = e.min + ot(t);
}
function Je(e, t, n, s) {
  Gi(e.x, t.x, n.x, s == null ? void 0 : s.x), Gi(e.y, t.y, n.y, s == null ? void 0 : s.y);
}
function zi(e, t, n, s, i) {
  return e -= t, e = qe(e, 1 / n, s), i !== void 0 && (e = qe(e, 1 / i, s)), e;
}
function Hl(e, t = 0, n = 1, s = 0.5, i, o = e, r = e) {
  if (bt.test(t) && (t = parseFloat(t), t = q(r.min, r.max, t / 100) - r.min), typeof t != "number")
    return;
  let a = q(o.min, o.max, s);
  e === o && (a -= t), e.min = zi(e.min, t, n, a, i), e.max = zi(e.max, t, n, a, i);
}
function Hi(e, t, [n, s, i], o, r) {
  Hl(e, t[n], t[s], t[i], t.scale, o, r);
}
const Xl = ["x", "scaleX", "originX"], Yl = ["y", "scaleY", "originY"];
function Xi(e, t, n, s) {
  Hi(e.x, t, Xl, n == null ? void 0 : n.x, s == null ? void 0 : s.x), Hi(e.y, t, Yl, n == null ? void 0 : n.y, s == null ? void 0 : s.y);
}
const Yi = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), qi = Yi("applewebkit/") && !Yi("chrome/") ? Math.round : xt;
function Zi(e) {
  e.min = qi(e.min), e.max = qi(e.max);
}
function ql(e) {
  Zi(e.x), Zi(e.y);
}
const Ji = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), qt = () => ({
  x: Ji(),
  y: Ji()
}), Qi = () => ({ min: 0, max: 0 }), et = () => ({
  x: Qi(),
  y: Qi()
});
function tr(e) {
  return e.translate === 0 && e.scale === 1;
}
function ia(e) {
  return tr(e.x) && tr(e.y);
}
function er(e, t) {
  return e.min === t.min && e.max === t.max;
}
function Zl(e, t) {
  return er(e.x, t.x) && er(e.y, t.y);
}
function nr(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function ra(e, t) {
  return nr(e.x, t.x) && nr(e.y, t.y);
}
function sr(e) {
  return ot(e.x) / ot(e.y);
}
function ir(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
class Jl {
  constructor() {
    this.members = [];
  }
  add(t) {
    os(this.members, t);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s === t || s === this.lead || s === this.prevLead)
        continue;
      const i = s.instance;
      (!i || i.isConnected === !1) && !s.snapshot && (Ut(this.members, s), s.unmount());
    }
    t.scheduleRender();
  }
  remove(t) {
    if (Ut(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    var n;
    for (let s = this.members.indexOf(t) - 1; s >= 0; s--) {
      const i = this.members[s];
      if (i.isPresent !== !1 && ((n = i.instance) == null ? void 0 : n.isConnected) !== !1)
        return this.promote(i), !0;
    }
    return !1;
  }
  promote(t, n) {
    var i;
    const s = this.lead;
    if (t !== s && (this.prevLead = s, this.lead = t, t.show(), s)) {
      s.updateSnapshot(), t.scheduleRender();
      const { layoutDependency: o } = s.options, { layoutDependency: r } = t.options;
      (o === void 0 || o !== r) && (t.resumeFrom = s, n && (s.preserveOpacity = !0), s.snapshot && (t.snapshot = s.snapshot, t.snapshot.latestValues = s.animationValues || s.latestValues), (i = t.root) != null && i.isUpdating && (t.isLayoutDirty = !0)), t.options.crossfade === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      var n, s, i, o, r;
      (s = (n = t.options).onExitComplete) == null || s.call(n), (r = (i = t.resumingFrom) == null ? void 0 : (o = i.options).onExitComplete) == null || r.call(o);
    });
  }
  scheduleRender() {
    this.members.forEach((t) => t.instance && t.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var t;
    (t = this.lead) != null && t.snapshot && (this.lead.snapshot = void 0);
  }
}
function rr(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const ue = {
  correct: (e, t) => {
    if (!t.target)
      return e;
    if (typeof e == "string")
      if (k.test(e))
        e = parseFloat(e);
      else
        return e;
    const n = rr(e, t.target.x), s = rr(e, t.target.y);
    return `${n}% ${s}%`;
  }
}, Ql = {
  correct: (e, { treeScale: t, projectionDelta: n }) => {
    const s = e, i = pt.parse(e);
    if (i.length > 5)
      return s;
    const o = pt.createTransformer(e), r = typeof i[0] != "number" ? 1 : 0, a = n.x.scale * t.x, c = n.y.scale * t.y;
    i[0 + r] /= a, i[1 + r] /= c;
    const u = q(a, c, 0.5);
    return typeof i[2 + r] == "number" && (i[2 + r] /= u), typeof i[3 + r] == "number" && (i[3 + r] /= u), o(i);
  }
}, th = {
  borderRadius: /* @__PURE__ */ Object.assign({}, ue, {
    applyTo: /* @__PURE__ */ Is.slice()
  }),
  borderTopLeftRadius: ue,
  borderTopRightRadius: ue,
  borderBottomLeftRadius: ue,
  borderBottomRightRadius: ue,
  boxShadow: Ql
};
function eh(e, t, n) {
  let s = "";
  const i = e.x.translate / t.x, o = e.y.translate / t.y, r = (n == null ? void 0 : n.z) || 0;
  (i || o || r) && (s = `translate3d(${i}px, ${o}px, ${r}px) `);
  let a = "";
  if (n) {
    const { transformPerspective: c } = n;
    c && (s = `perspective(${c}px) ${s}`);
    for (let u = 0; u < ie.length; u++) {
      const l = ie[u], h = n[l];
      h && (a += `${l}(${h}deg) `), !u && n.pathRotation && (a += `rotate(${n.pathRotation}deg) `);
    }
  }
  if (a) {
    (t.x !== 1 || t.y !== 1) && (s += `scale(${1 / t.x}, ${1 / t.y}) `), s += a;
    const c = e.x.scale * t.x, u = e.y.scale * t.y;
    (c !== 1 || u !== 1) && (s += `scale(${c}, ${u})`);
  } else e.x.scale !== 1 || e.y.scale !== 1 ? s += `scale(${e.x.scale}, ${e.y.scale})` : !s && (t.x !== 1 || t.y !== 1) && (s = "scale(1, 1)");
  return s || "none";
}
function vt(e) {
  return [e("x"), e("y")];
}
const nh = (e, t) => e.depth - t.depth;
class sh {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(t) {
    os(this.children, t), this.isDirty = !0;
  }
  remove(t) {
    Ut(this.children, t), this.isDirty = !0;
  }
  forEach(t) {
    this.isDirty && this.children.sort(nh), this.isDirty = !1, this.children.forEach(t);
  }
}
const Ue = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, or = ["z", "skew", "skewZ"], ih = 1e3;
let rh = 0;
function ar(e, t, n, s) {
  const { latestValues: i } = t;
  i[e] && (n[e] = i[e], t.setStaticValue(e, 0), s && (s[e] = 0));
}
const Pn = (e) => {
  var t;
  return e.instance && ((t = _t.get(e.instance)) == null ? void 0 : t.demote()) && e.resetSkewAndRotation();
};
function oa(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: t } = e.options;
  if (!t)
    return;
  const n = Wo(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: o } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", z, !(i || o));
  }
  const { parent: s } = e;
  s && !s.hasCheckedOptimisedAppear && oa(s);
}
function aa(e) {
  if (e)
    return e.options.allowProjection !== !1 ? e.projection : aa(e.parent);
}
function ca({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: s, resetTransform: i }) {
  return Object.assign(fe, {
    ...th,
    ...fe
  }), class {
    /**
     * Create the projection node of a `motion` component's VisualElement,
     * from its props. This runs while the component renders, before its
     * children. It's here rather than in the component so React
     * bundles only include it with the features that supply a
     * ProjectionNode. Vanilla bundles that use the projection node
     * (drag(), animateLayout()) include it too, as a class static
     * can't be tree-shaken.
     */
    static create(r, a, c) {
      var x;
      const { layoutId: u, layout: l, drag: h, dragConstraints: f, layoutScroll: d, layoutRoot: p, layoutAnchor: g, layoutCrossfade: m } = a, y = r.projection = new this(r.latestValues, a["data-framer-portal-id"] ? void 0 : aa(r.parent));
      y.setOptions({
        layoutId: u,
        layout: l,
        alwaysMeasureLayout: !!h || f && Fl(f),
        visualElement: r,
        /**
         * TODO: Update options in an effect. This could be tricky as it'll be too late
         * to update by the time layout animations run.
         * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
         * ensuring it gets called if there's no potential layout animations.
         *
         */
        animationType: typeof l == "string" ? l : "both",
        initialPromotionConfig: c,
        crossfade: m,
        layoutScroll: d,
        layoutRoot: p,
        layoutAnchor: g
      });
      const T = (x = y.getStack()) == null ? void 0 : x.lead;
      T && !y.root.isUpdateBlocked() && (T.willUpdate(), T.scheduleCheckAfterUnmount());
    }
    constructor(r = {}, a = t == null ? void 0 : t()) {
      this.id = rh++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(ch), this.nodes.forEach(gh), this.nodes.forEach(yh), this.nodes.forEach(uh);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = r, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let c = 0; c < this.path.length; c++)
        this.path[c].shouldResetTransform = !0;
      this.root === this && (this.nodes = new sh());
    }
    addEventListener(r, a) {
      return this.eventHandlers.has(r) || this.eventHandlers.set(r, new $e()), this.eventHandlers.get(r).add(a);
    }
    notifyListeners(r, ...a) {
      var c;
      (c = this.eventHandlers.get(r)) == null || c.notify(...a);
    }
    hasListeners(r) {
      return this.eventHandlers.has(r);
    }
    /**
     * Lifecycles
     */
    mount(r) {
      var l;
      if (this.instance)
        return;
      this.isSVG = oe(r) && !Ol(r), this.instance = r;
      const { layoutId: a, layout: c, visualElement: u } = this.options;
      if (u && !u.current && u.mount(r), this.root.nodes.add(this), (l = this.parent) == null || l.children.add(this), this.root.hasTreeAnimated && (c || a) && (this.isLayoutDirty = !0), e) {
        let h, f = 0;
        const d = () => this.root.updateBlockedByResize = !1;
        z.read(() => {
          f = window.innerWidth;
        }), e(r, () => {
          const p = window.innerWidth;
          p !== f && (f = p, this.root.updateBlockedByResize = !0, h == null || h(), h = Il(d, 250), Ue.hasAnimatedSinceResize && (Ue.hasAnimatedSinceResize = !1, this.nodes.forEach(lr)));
        });
      }
      a && this.root.registerSharedNode(a, this), this.addLayoutListener();
    }
    /**
     * Only register the layout animation handler if this node requires
     * layout animation. This is called on mount, and again whenever options
     * change, as `layout` or `layoutId` may be enabled after mount.
     */
    addLayoutListener() {
      const { layoutId: r, layout: a, visualElement: c, animate: u } = this.options;
      !this.instance || this.hasLayoutListener || u === !1 || !c || !(r || a) || (this.hasLayoutListener = !0, this.addEventListener("didUpdate", ({ delta: l, hasLayoutChanged: h, hasRelativeLayoutChanged: f, layout: d }) => {
        var x, w;
        if (this.isAnimationBlocked) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const p = this.options.transition || c.getDefaultTransition() || Sh, { onLayoutAnimationStart: g, onLayoutAnimationComplete: m } = c.getProps(), y = !this.targetLayout || !ra(this.targetLayout, d), T = !h && f;
        if (this.options.layoutRoot || this.resumeFrom || T || h && (y || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const M = {
            ...Rs(p, "layout"),
            onPlay: g,
            onComplete: m
          };
          (c.shouldReduceMotion || this.options.layoutRoot) && (M.delay = 0, M.type = !1), this.startAnimation(M), this.setAnimationOrigin(l, T, M.path);
        } else
          h || lr(this), this.isLead() && ((w = (x = this.options).onExitComplete) == null || w.call(x));
        this.targetLayout = d;
      }));
    }
    unmount() {
      var r, a;
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this), (r = this.getStack()) == null || r.remove(this), (a = this.parent) == null || a.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), this.hasLayoutListener = !1, ct(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    // Note: currently only running on root node
    startUpdate() {
      var r;
      this.isUpdateBlocked() || (this.isUpdating = !0, (r = this.nodes) == null || r.forEach(vh), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: r } = this.options;
      return r && r.getProps().transformTemplate;
    }
    willUpdate(r = !0) {
      var l, h;
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        (h = (l = this.options).onExitComplete) == null || h.call(l);
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && oa(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      Pn(this), this.isLayoutDirty = !0;
      for (let f = 0; f < this.path.length; f++) {
        const d = this.path[f];
        d.shouldResetTransform = !0, Pn(d), (typeof d.latestValues.x == "string" || typeof d.latestValues.y == "string") && (d.isLayoutDirty = !0), d.updateScroll("snapshot"), d.options.layoutRoot && d.willUpdate(!1), d.isAnimationBlocked && (d.dragSnapshot || (d.dragSnapshot = d.measure()), this.dragAncestor = d);
      }
      const { layoutId: a, layout: c } = this.options;
      if (a === void 0 && !c)
        return;
      const u = this.getTransformTemplate();
      this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0, this.updateSnapshot(), r && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const c = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), c && this.nodes.forEach(hh), this.nodes.forEach(cr);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(ur);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(dh), this.nodes.forEach(ph), this.nodes.forEach(mh), this.nodes.forEach(oh), this.nodes.forEach(ah)) : this.nodes.forEach(ur), this.clearAllSnapshots();
      const a = H.now();
      tt.delta = Ct(0, 1e3 / 60, a - tt.timestamp), tt.timestamp = a, tt.isProcessing = !0, yn.update.process(tt), yn.preRender.process(tt), yn.render.process(tt), tt.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Pe.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(lh), this.sharedNodes.forEach((r, a) => r.members.length ? r.removeLeadSnapshot() : this.sharedNodes.delete(a));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, z.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      z.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !ot(this.snapshot.measuredBox.x) && !ot(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let c = 0; c < this.path.length; c++)
          this.path[c].updateScroll();
      const r = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = et()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a == null || a.notify("LayoutMeasure", this.layout.layoutBox, r == null ? void 0 : r.layoutBox);
    }
    updateScroll(r = "measure") {
      const { scroll: a, instance: c } = this, { animationId: u } = this.root;
      if (this.options.layoutScroll && c && !(a && a.animationId === u && a.phase === r)) {
        const l = s(c);
        this.scroll = {
          animationId: u,
          phase: r,
          isRoot: l,
          offset: n(c),
          wasRoot: a ? a.isRoot : l
        };
      }
    }
    resetTransform() {
      if (!i)
        return;
      const r = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
      r && Pn(this);
      const a = this.projectionDelta && !ia(this.projectionDelta), c = this.getTransformTemplate(), u = c ? c(this.latestValues, "") : void 0, l = u !== this.prevTransformTemplateValue;
      r && this.instance && (a || Ft(this.latestValues) || l) && (i(this.instance, u), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(r = !0) {
      const a = this.measurePageBox();
      let c = this.removeElementScroll(a);
      return r && (c = this.removeTransform(c)), ql(c), {
        animationId: this.root.animationId,
        measuredBox: a,
        layoutBox: c,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var u;
      const { visualElement: r } = this.options;
      if (!r)
        return et();
      const a = r.measureViewportBox();
      if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(wh))) {
        const { scroll: l } = this.root;
        l && (Tt(a.x, l.offset.x), Tt(a.y, l.offset.y));
      }
      return a;
    }
    removeElementScroll(r) {
      var c;
      const a = et();
      if (gt(a, r), (c = this.scroll) != null && c.wasRoot)
        return a;
      for (let u = 0; u < this.path.length; u++) {
        const l = this.path[u], { scroll: h, options: f } = l;
        l !== this.root && h && f.layoutScroll && (h.wasRoot && gt(a, r), Tt(a.x, h.offset.x), Tt(a.y, h.offset.y));
      }
      return a;
    }
    applyTransform(r, a = !1, c, u, l = 0) {
      var f, d;
      const h = c || et();
      gt(h, r);
      for (let p = l; p < this.path.length; p++) {
        const g = this.path[p];
        !a && g.options.layoutScroll && g.scroll && g !== g.root && (Tt(h.x, -g.scroll.offset.x), Tt(h.y, -g.scroll.offset.y)), Ft(g.latestValues) && je(h, g.latestValues, (f = g.layout) == null ? void 0 : f.layoutBox);
      }
      return !u && Ft(this.latestValues) && je(h, this.latestValues, (d = this.layout) == null ? void 0 : d.layoutBox), h;
    }
    removeTransform(r) {
      var c;
      const a = et();
      gt(a, r);
      for (let u = 0; u < this.path.length; u++) {
        const l = this.path[u];
        if (!Ft(l.latestValues))
          continue;
        let h;
        l.instance && (Zn(l.latestValues) && l.updateSnapshot(), h = et(), gt(h, l.measurePageBox())), Xi(a, l.latestValues, (c = l.snapshot) == null ? void 0 : c.layoutBox, h);
      }
      return Ft(this.latestValues) && Xi(a, this.latestValues), a;
    }
    setTargetDelta(r) {
      this.targetDelta = r, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(r) {
      this.options = {
        ...this.options,
        ...r,
        crossfade: r.crossfade !== void 0 ? r.crossfade : !0
      }, this.addLayoutListener();
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== tt.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(r = !1) {
      var d;
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const c = !!this.resumingFrom || this !== a;
      if (!(r || c && this.isSharedProjectionDirty || this.isProjectionDirty || (d = this.parent) != null && d.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: l, layoutId: h } = this.options;
      if (!this.layout || !(l || h))
        return;
      this.resolvedRelativeTargetAt = tt.timestamp;
      const f = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = et(), this.targetWithTransforms = et()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), zl(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target, !0) : gt(this.target, this.layout.layoutBox), ta(this.target, this.targetDelta)) : gt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && f && (!f.resumingFrom == !this.resumingFrom || /**
       * Shared layout animations within a layoutRoot
       * animate relative to it.
       */
      f.options.layoutRoot && !f.resumingFrom) && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Zn(this.parent.latestValues) || Qo(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(r, a, c) {
      this.relativeParent = r, this.forceRelativeParentToResolveTarget(), this.relativeTarget = et(), this.relativeTargetOrigin = et(), Je(this.relativeTargetOrigin, a, c, this.options.layoutAnchor || void 0), gt(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var p, g;
      const r = this.getLead(), a = !!this.resumingFrom || this !== r;
      let c = !0;
      if ((this.isProjectionDirty || (p = this.parent) != null && p.isProjectionDirty) && (c = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (c = !1), this.resolvedRelativeTargetAt === tt.timestamp && (c = !1), c)
        return;
      const { layout: u, layoutId: l } = this.options;
      if (this.isTreeAnimating = !!((g = this.parent) != null && g.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(u || l))
        return;
      gt(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x, f = this.treeScale.y;
      Ml(this.layoutCorrected, this.treeScale, this.path, a && (r.relativeTarget && !r.relativeParent.resumingFrom ? r.relativeParent : !0)), r.layout && !r.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (r.target = r.layout.layoutBox, r.targetWithTransforms = et());
      const { target: d } = r;
      if (!d) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (_i(this.prevProjectionDelta.x, this.projectionDelta.x), _i(this.prevProjectionDelta.y, this.projectionDelta.y)), Ze(this.projectionDelta, this.layoutCorrected, d, this.latestValues), (this.treeScale.x !== h || this.treeScale.y !== f || !ir(this.projectionDelta.x, this.prevProjectionDelta.x) || !ir(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", d));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(r = !0) {
      var a, c;
      (a = this.options.visualElement) == null || a.scheduleRender(), r && ((c = this.getStack()) == null || c.scheduleRender()), this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = qt(), this.projectionDelta = qt(), this.projectionDeltaWithTransform = qt();
    }
    setAnimationOrigin(r, a = !1, c) {
      var w;
      const u = this.snapshot, l = u ? u.latestValues : {}, h = { ...this.latestValues }, f = qt();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const d = et(), p = (u == null ? void 0 : u.source) !== ((w = this.layout) == null ? void 0 : w.source), g = this.getStack(), m = !g || g.members.length <= 1, y = !!(p && !m && this.options.crossfade === !0 && !this.path.some(xh));
      this.animationProgress = 0;
      let T;
      const x = c == null ? void 0 : c.interpolateProjection(r);
      this.mixTargetDelta = (M) => {
        const C = M / 1e3, v = x == null ? void 0 : x(C);
        hr(f.x, r.x, C), hr(f.y, r.y, C), v && (f.x.translate = v.x, f.y.translate = v.y), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Je(d, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Th(this.relativeTarget, this.relativeTargetOrigin, d, C), T && Zl(this.relativeTarget, T) && (this.isProjectionDirty = !1), T || (T = et()), gt(T, this.relativeTarget)), p && (this.animationValues = h, jl(h, l, this.latestValues, C, y, m)), (v == null ? void 0 : v.rotate) !== void 0 && (this.animationValues || (this.animationValues = h), this.animationValues.pathRotation = v.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = C;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(r) {
      var a, c, u;
      this.notifyListeners("animationStart"), (a = this.currentAnimation) == null || a.stop(), (u = (c = this.resumingFrom) == null ? void 0 : c.currentAnimation) == null || u.stop(), this.pendingAnimation && (ct(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = z.update(() => {
        Ue.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Dt(0)), this.motionValue.jump(0, !1), this.currentAnimation = $s(this.motionValue, [0, 1e3], {
          ...r,
          velocity: 0,
          isSync: !0,
          onUpdate: (l) => {
            this.mixTargetDelta(l), r.onUpdate && r.onUpdate(l);
          },
          onComplete: () => {
            r.onComplete && r.onComplete(), this.completeAnimation();
          }
        }), zc(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const r = this.getStack();
      r && r.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      var r;
      this.currentAnimation && ((r = this.mixTargetDelta) == null || r.call(this, ih), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const r = this.getLead(), { targetWithTransforms: a, layout: c, latestValues: u } = r;
      let { target: l } = r;
      if (!(!a || !l || !c)) {
        if (this !== r && this.layout && c && ua(this.options.animationType, this.layout.layoutBox, c.layoutBox)) {
          const { layoutBox: h } = this.layout, f = l;
          l = this.target || et(), dr(l.x, f.x, h.x), dr(l.y, f.y, h.y);
        }
        gt(a, l), je(a, u), Ze(this.projectionDeltaWithTransform, this.layoutCorrected, a, u);
      }
    }
    registerSharedNode(r, a) {
      this.sharedNodes.has(r) || this.sharedNodes.set(r, new Jl()), this.sharedNodes.get(r).add(a);
      const u = a.options.initialPromotionConfig;
      a.promote({
        transition: u == null ? void 0 : u.transition,
        preserveFollowOpacity: u != null && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
      });
    }
    isLead() {
      const r = this.getStack();
      return r ? r.lead === this : !0;
    }
    getLead() {
      var a;
      const { layoutId: r } = this.options;
      return r ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this;
    }
    getPrevLead() {
      var a;
      const { layoutId: r } = this.options;
      return r ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0;
    }
    getStack() {
      const { layoutId: r } = this.options;
      if (r)
        return this.root.sharedNodes.get(r);
    }
    promote({ needsReset: r, transition: a, preserveFollowOpacity: c } = {}) {
      var u;
      (u = this.getStack()) == null || u.promote(this, c), r && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({ transition: a });
    }
    relegate() {
      var r;
      return ((r = this.getStack()) == null ? void 0 : r.relegate(this)) || !1;
    }
    resetSkewAndRotation() {
      const { visualElement: r } = this.options;
      if (!r)
        return;
      const { latestValues: a } = r;
      if (!Jo(a))
        return;
      const c = {};
      for (let u = 0; u < or.length; u++)
        ar(or[u], r, c, this.animationValues);
      for (let u = 0; u < ie.length; u++)
        ar(ie[u], r, c, this.animationValues);
      r.render();
      for (const u in c)
        r.setStaticValue(u, c[u]), this.animationValues && (this.animationValues[u] = c[u]);
      r.scheduleRender();
    }
    applyProjectionStyles(r, a) {
      if (!this.instance || this.isSVG)
        return;
      const c = this.getLead();
      if (!this.isVisible && c !== this) {
        r.visibility = "hidden";
        return;
      }
      const u = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, r.visibility = "", r.opacity = "", r.pointerEvents = Ne(a == null ? void 0 : a.pointerEvents) || "", r.transform = u ? u(this.latestValues, "") : "none";
        return;
      }
      if (!this.projectionDelta || !this.layout || !c.target) {
        (this.options.layoutId || this.needsShow) && (this.needsShow = !1, r.visibility = "", r.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, r.pointerEvents = Ne(a == null ? void 0 : a.pointerEvents) || ""), this.hasProjected && !Ft(this.latestValues) && (r.transform = u ? u({}, "") : "none", this.hasProjected = !1);
        return;
      }
      r.visibility = "";
      const l = c.animationValues || c.latestValues;
      this.applyTransformsToTarget();
      let h = eh(this.projectionDeltaWithTransform, this.treeScale, l);
      u && (h = u(l, h)), r.transform = h;
      const { x: f, y: d } = this.projectionDelta;
      r.transformOrigin = `${f.origin * 100}% ${d.origin * 100}% 0`, c.animationValues ? r.opacity = c === this ? l.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : l.opacityExit : r.opacity = c === this ? l.opacity !== void 0 ? l.opacity : "" : l.opacityExit !== void 0 ? l.opacityExit : 0;
      for (const p in fe) {
        if (l[p] === void 0)
          continue;
        const { correct: g, applyTo: m, isCSSVariable: y } = fe[p], T = h === "none" ? l[p] : g(l[p], c);
        if (m) {
          const x = m.length;
          for (let w = 0; w < x; w++)
            r[m[w]] = T;
        } else
          y ? this.options.visualElement.renderState.vars[p] = T : r[p] = T;
      }
      this.options.layoutId && (r.pointerEvents = c === this ? Ne(a == null ? void 0 : a.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((r) => {
        var a;
        return (a = r.currentAnimation) == null ? void 0 : a.stop();
      }), this.root.nodes.forEach(cr), this.root.sharedNodes.clear();
    }
  };
}
function oh(e) {
  e.updateLayout(), fh(e);
}
function ah(e) {
  var n, s, i, o;
  const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const { layoutBox: r, measuredBox: a } = e.layout, { animationType: c } = e.options, u = t.source !== e.layout.source, l = (y, T) => {
      if (c === "size")
        vt((x) => {
          const w = ot(y[x]);
          y[x].min = T[x].min, y[x].max = y[x].min + w;
        });
      else if (c === "x" || c === "y") {
        const x = c === "x" ? "y" : "x";
        Qn(y[x], T[x]);
      } else ua(c, t.layoutBox, r) && vt((x) => {
        const w = ot(T[x]);
        y[x].max = y[x].min + w, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[x].max = e.relativeTarget[x].min + w);
      });
    }, h = u ? t.measuredBox : t.layoutBox;
    l(h, r);
    const f = qt();
    Ze(f, r, t.layoutBox);
    const d = qt();
    Ze(d, u ? e.applyTransform(a, !0) : r, h);
    const p = !ia(f);
    let g = !1;
    const m = e.getClosestProjectingParent();
    if ((!u || m != null && m.options.layoutRoot && ((s = e.resumeFrom) != null && s.path.includes(m))) && m && !m.resumeFrom) {
      const { snapshot: y, layout: T } = m;
      if (y && T) {
        const x = e.options.layoutAnchor || void 0, w = et();
        Je(w, u ? e.resumeFrom.applyTransform(t.layoutBox, !0, void 0, !0, m.depth + 1) : t.layoutBox, y.layoutBox, x);
        const M = et();
        Je(M, r, T.layoutBox, x), u && l(w, M), ra(w, M) || (g = !0), m.options.layoutRoot && (e.relativeTarget = M, e.relativeTargetOrigin = w, e.relativeParent = m);
      }
    }
    e.notifyListeners("didUpdate", {
      layout: r,
      snapshot: t,
      delta: d,
      layoutDelta: f,
      hasLayoutChanged: p,
      hasRelativeLayoutChanged: g
    });
  } else e.isLead() && ((o = (i = e.options).onExitComplete) == null || o.call(i));
  e.options.transition = void 0;
}
function ch(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function uh(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function lh(e) {
  e.clearSnapshot();
}
function cr(e) {
  e.clearMeasurements();
}
function hh(e) {
  e.isLayoutDirty = !0, e.updateLayout();
}
function ur(e) {
  e.isLayoutDirty = !1;
}
function fh(e) {
  const { snapshot: t, dragAncestor: n } = e, s = (n == null ? void 0 : n.isAnimationBlocked) && n.layout;
  if (!t || !s || e.resumeFrom || e.isAnimationBlocked)
    return;
  const i = n.dragSnapshot;
  vt((o) => Tt(t.layoutBox[o], s.layoutBox[o].min - i.layoutBox[o].min));
}
function dh(e) {
  e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.dragSnapshot || e.layout, e.isLayoutDirty = !0);
}
function ph(e) {
  var t;
  e.relativeTarget && ((t = e.relativeParent) != null && t.isLayoutDirty) && (e.currentAnimation ? e.isLayoutDirty = !0 : (e.targetDelta = void 0, e.removeRelativeTarget()));
}
function mh(e) {
  const { visualElement: t } = e.options;
  t != null && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function lr(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function gh(e) {
  e.resolveTargetDelta();
}
function yh(e) {
  e.calcProjection();
}
function vh(e) {
  e.resetSkewAndRotation();
}
function hr(e, t, n) {
  e.translate = q(t.translate, 0, n), e.scale = q(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function fr(e, t, n, s) {
  e.min = q(t.min, n.min, s), e.max = q(t.max, n.max, s);
}
function Th(e, t, n, s) {
  fr(e.x, t.x, n.x, s), fr(e.y, t.y, n.y, s);
}
function xh(e) {
  var t;
  return ((t = e.animationValues) == null ? void 0 : t.opacityExit) !== void 0;
}
const Sh = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
};
function dr(e, t, n) {
  e.max = ot(n) + (e.min = t.min);
}
function ua(e, t, n) {
  return e === "position" || e === "preserve-aspect" && !Gl(sr(t), sr(n), 0.2);
}
function wh(e) {
  var t;
  return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot);
}
function Kt(e, t, n, s = { passive: !0 }) {
  return e.addEventListener(t, n, s), () => e.removeEventListener(t, n, s);
}
const Ah = /* @__PURE__ */ ca({
  attachResizeListener: (e, t) => Kt(e, "resize", t),
  measureScroll: Cl,
  checkIsScrollRoot: () => !0
}), We = {
  current: void 0
}, la = /* @__PURE__ */ ca({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!We.current) {
      const e = new Ah({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), We.current = e;
    }
    return We.current;
  },
  resetTransform: (e, t) => {
    e.style.transform = t !== void 0 ? t : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), ha = /* @__PURE__ */ new WeakMap();
function cn(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function Me(e) {
  return typeof e == "string" || Array.isArray(e);
}
const un = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "whilePinch",
  "exit"
], pr = /* @__PURE__ */ ["initial"].concat(un);
function ln(e) {
  if (cn(e.animate))
    return !0;
  for (let t = 0; t < pr.length; t++)
    if (Me(e[pr[t]]))
      return !0;
  return !1;
}
function fa(e) {
  return !!(ln(e) || e.variants);
}
function bh(e, t, n) {
  for (const s in t) {
    const i = t[s], o = n[s];
    if (st(i))
      e.addValue(s, i);
    else if (st(o))
      e.addValue(s, Dt(i, { owner: e }));
    else if (o !== i)
      if (e.hasValue(s)) {
        const r = e.getValue(s);
        r.liveStyle === !0 ? r.jump(i) : r.hasAnimated || r.set(i);
      } else {
        const r = e.getStaticValue(s);
        e.addValue(s, Dt(r !== void 0 ? r : i, { owner: e }));
      }
  }
  for (const s in n)
    t[s] === void 0 && e.removeValue(s);
  return t;
}
const Qe = { current: null }, Gs = { current: !1 }, Ph = typeof window < "u";
function da() {
  if (Gs.current = !0, !!Ph)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), t = () => Qe.current = e.matches;
      e.addEventListener("change", t), t();
    } else
      Qe.current = !1;
}
const mr = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let tn = {};
function pa(e) {
  tn = e;
}
function Mh() {
  return tn;
}
class Dh {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(t, n, s) {
    return {};
  }
  constructor({ parent: t, props: n, presenceContext: s, reducedMotionConfig: i, skipAnimations: o, blockInitialAnimation: r, visualState: a }, c = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Cs, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const d = H.now();
      this.renderScheduledAt < d && (this.renderScheduledAt = d, z.render(this.render, !1, !0));
    };
    const { latestValues: u, renderState: l } = a;
    this.latestValues = u, this.baseTarget = { ...u }, this.initialValues = n.initial ? { ...u } : {}, this.renderState = l, this.parent = t, this.props = n, this.presenceContext = s, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.skipAnimationsConfig = o, this.options = c, this.blockInitialAnimation = !!r, this.isControllingVariants = ln(n), this.isVariantNode = fa(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: h, ...f } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const d in f) {
      const p = f[d];
      u[d] !== void 0 && st(p) && p.set(u[d]);
    }
  }
  mount(t) {
    var s, i, o, r;
    const n = this.presenceContext;
    if (this.hasBeenMounted && (n == null ? void 0 : n.isPresent) !== !1 && !(n != null && n.keepValuesOnRemount))
      for (const a in this.initialValues)
        (s = this.values.get(a)) == null || s.jump(this.initialValues[a]), this.latestValues[a] = this.initialValues[a];
    if (this.current = t, ha.set(t, this), (i = this.projection) != null && i.instance || ((o = this.projection) == null || o.mount(t)), this.isVariantNode && !this.isControllingVariants) {
      let a = this;
      do
        a = a.props.inherit !== !1 && a.parent;
      while (a && !a.isVariantNode);
      if (a) {
        const { variantChildren: c } = a;
        c.add(this), this.removeFromVariantTree = () => c.delete(this);
      }
    }
    this.values.forEach((a, c) => this.bindToMotionValue(c, a)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Gs.current || da(), this.shouldReduceMotion = Qe.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (r = this.parent) == null || r.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var t, n, s;
    (t = this.projection) == null || t.unmount(), ct(this.notifyUpdate), ct(this.render), this.valueSubscriptions.forEach((i) => i()), this.valueSubscriptions.clear(), (n = this.removeFromVariantTree) == null || n.call(this), (s = this.parent) == null || s.removeChild(this);
    for (const i in this.events)
      this.events[i].clear();
    for (const i in this.features) {
      const o = this.features[i];
      o && (o.unmount(), o.isMounted = !1);
    }
    this.current = null;
  }
  addChild(t) {
    this.children.add(t), (this.enteringChildren || (this.enteringChildren = /* @__PURE__ */ new Set())).add(t);
  }
  removeChild(t) {
    var n;
    this.children.delete(t), (n = this.enteringChildren) == null || n.delete(t);
  }
  bindToMotionValue(t, n) {
    var r;
    if ((r = this.valueSubscriptions.get(t)) == null || r(), n.accelerate && Xn.has(t) && this.current instanceof HTMLElement) {
      const { factory: a, keyframes: c, times: u, ease: l, duration: h } = n.accelerate, f = new ko({
        element: this.current,
        name: t,
        keyframes: c,
        times: u,
        ease: l,
        duration: /* @__PURE__ */ it(h)
      }), d = a(f);
      this.valueSubscriptions.set(t, () => {
        d(), f.cancel();
      });
      return;
    }
    const s = lt.has(t);
    s && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (a) => {
      var c;
      this.latestValues[t] = a, this.props.onUpdate && z.preRender(this.notifyUpdate), s && (this.projection && (this.projection.isTransformDirty = !0), (c = _t.get(this.current)) == null || c.check()), this.scheduleRender();
    });
    let o;
    typeof window < "u" && window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
      i(), o == null || o();
    });
  }
  sortNodePosition(t) {
    return !this.current || !t.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in tn) {
      const n = tn[t];
      if (!n)
        continue;
      const { isEnabled: s, Feature: i } = n;
      if (!this.features[t] && i && s(this.props) && (this.features[t] = new i(this)), this.features[t]) {
        const o = this.features[t];
        o.isMounted ? o.update() : (o.mount(), o.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : et();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(t, n) {
    var o, r, a, c;
    const { transformTemplate: s, onUpdate: i } = this.props;
    (t.transformTemplate || s) && this.scheduleRender(), (t.transformTemplate && !s || t.onUpdate && !i) && ((o = _t.get(this.current)) == null || o.demote()), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let u = 0; u < mr.length; u++) {
      const l = mr[u];
      (a = (r = this.propEventSubscriptions)[l]) == null || a.call(r), delete this.propEventSubscriptions[l];
      const h = "on" + l, f = t[h];
      f && (this.propEventSubscriptions[l] = this.on(l, f));
    }
    this.prevMotionValues = bh(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), (c = this.handleChildMotionValue) == null || c.call(this);
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(t) {
    var n;
    return (n = this.props.variants) == null ? void 0 : n[t];
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(t, n) {
    const s = this.values.get(t);
    if (n !== s) {
      s && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n);
      const i = n.get();
      i !== void 0 && (this.latestValues[t] = i);
    }
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(t) {
    var n;
    this.values.delete(t), (n = this.valueSubscriptions.get(t)) == null || n(), this.valueSubscriptions.delete(t), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    var i, o;
    let s = (i = this.props.values) == null ? void 0 : i[t];
    return s || (s = this.values.get(t), s === void 0 && n !== void 0 && (s = Dt(n ?? ((o = this.getDefaultValue) == null ? void 0 : o.call(this, t)), {
      owner: this
    }), this.addValue(t, s)), s);
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(t, n) {
    let s = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
    return s != null && (typeof s == "string" && (as(s) || us(s)) ? s = parseFloat(s) : (
      /**
       * If the value as read isn't animatable (e.g. "none") but
       * the target is, derive an animatable none from the target.
       * A value is animatable if it's a number or contains a
       * number or color, which is cheaper to check than trying
       * every value type in turn.
       */
      typeof s != "number" && !pt.test(s) && pt.test(n) && (s = Ms(t, n))
    ), this.setBaseTarget(t, st(s) ? s.get() : s)), st(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  on(t, n) {
    return (this.events[t] || (this.events[t] = new $e())).add(n);
  }
  notify(t, ...n) {
    var s;
    (s = this.events[t]) == null || s.notify(...n);
  }
  scheduleRenderMicrotask() {
    Pe.render(this.render);
  }
}
class ma extends Dh {
  constructor() {
    super(...arguments), this.KeyframeResolver = Ko;
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    const s = t.style;
    return s ? s[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: s }) {
    delete n[t], delete s[t];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    st(t) && (this.childSubscription = t.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
function ga(e, { style: t, vars: n }, s, i) {
  const o = e.style;
  let r;
  for (r in t)
    o[r] = t[r];
  i == null || i.applyProjectionStyles(o, s);
  for (r in n)
    o.setProperty(r, n[r]);
}
function ya(e, { layout: t, layoutId: n }) {
  return lt.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!fe[e] || e === "opacity");
}
function zs(e, t, n) {
  var r;
  const s = e.style, i = t == null ? void 0 : t.style, o = {};
  if (!s)
    return o;
  for (const a in s)
    (st(s[a]) || i && st(i[a]) || ya(a, e) || ((r = n == null ? void 0 : n.getValue(a)) == null ? void 0 : r.liveStyle) !== void 0) && (o[a] = s[a]);
  return o;
}
function Ch(e) {
  return window.getComputedStyle(e);
}
class Vh extends ma {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = ga;
  }
  mount(t) {
    super.mount(t);
  }
  readValueFromInstance(t, n) {
    var s;
    if (lt.has(n))
      return (s = this.projection) != null && s.isProjecting ? we(n) : Mo(t, n);
    {
      const i = Ch(t), o = (io(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return Ks(t, n);
  }
  build(t, n, s) {
    Ws(t, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return zs(t, n, s);
  }
}
const De = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1;
function Hs(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const Eh = (e) => (t) => De(t) && e(t, Hs(t));
function me(e, t, n, s) {
  return Kt(e, t, Eh(n), s);
}
const _e = /* @__PURE__ */ new WeakMap();
let Et;
const va = (e, t, n) => (s, i) => i && i[0] ? i[0][e + "Size"] : oe(s) && "getBBox" in s ? s.getBBox()[t] : s[n], Rh = /* @__PURE__ */ va("inline", "width", "offsetWidth"), kh = /* @__PURE__ */ va("block", "height", "offsetHeight");
function Lh({ target: e, borderBoxSize: t }) {
  var n;
  (n = _e.get(e)) == null || n.forEach((s) => {
    s(e, {
      get width() {
        return Rh(e, t);
      },
      get height() {
        return kh(e, t);
      }
    });
  });
}
function Ih(e) {
  e.forEach(Lh);
}
function Fh() {
  typeof ResizeObserver > "u" || (Et = new ResizeObserver(Ih));
}
function Oh(e, t) {
  Et || Fh();
  const n = js(e);
  return n.forEach((s) => {
    let i = _e.get(s);
    i || (i = /* @__PURE__ */ new Set(), _e.set(s, i)), i.add(t), Et == null || Et.observe(s);
  }), () => {
    n.forEach((s) => {
      const i = _e.get(s);
      i == null || i.delete(t), i != null && i.size || Et == null || Et.unobserve(s);
    });
  };
}
const Ke = /* @__PURE__ */ new Set();
let Zt;
function Bh() {
  Zt = () => {
    const e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Ke.forEach((t) => t(e));
  }, window.addEventListener("resize", Zt);
}
function jh(e) {
  return Ke.add(e), Zt || Bh(), () => {
    Ke.delete(e), !Ke.size && typeof Zt == "function" && (window.removeEventListener("resize", Zt), Zt = void 0);
  };
}
function gr(e, t) {
  return Os(typeof e == "function" ? jh(e) : Oh(e, t));
}
const yr = (e, t) => Math.abs(e - t);
function Nh(e, t) {
  const n = yr(e.x, t.x), s = yr(e.y, t.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const vr = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Ta {
  constructor(t, n, { transformPagePoint: s, contextWindow: i = window, dragSnapToOrigin: o = !1, distanceThreshold: r = 3, element: a, immediate: c } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.onElementScroll = (p) => {
      this.handleScroll(p.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Fe(this.lastRawMoveEventInfo, this.transformPagePoint));
      const p = Dn(this.lastMoveEventInfo, this.history), g = this.startEvent !== null, m = Nh(p.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!g && !m)
        return;
      const { point: y } = p;
      this.history.push({ ...y, timestamp: H.now() });
      const { onStart: T, onMove: x } = this.handlers;
      g || (T == null || T(this.lastMoveEvent, p), this.startEvent = this.lastMoveEvent), x == null || x(this.lastMoveEvent, p);
    }, this.handlePointerMove = (p, g) => {
      this.handleScroll(window), this.lastMoveEvent = p, this.lastRawMoveEventInfo = g, this.lastMoveEventInfo = Fe(g, this.transformPagePoint), this.hasPendingMove = !0, z.update(this.updatePoint, !0);
    }, this.handlePointerUp = (p, g) => {
      this.hasPendingMove && this.updatePoint(), this.end();
      const { onEnd: m, onSessionEnd: y, resumeAnimation: T } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && (T == null || T()), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const x = Dn(p.type === "pointercancel" ? this.lastMoveEventInfo : Fe(g, this.transformPagePoint), this.history);
      this.startEvent && (m == null || m(p, x)), y == null || y(p, x);
    }, !De(t))
      return;
    this.dragSnapToOrigin = o, this.handlers = n, this.transformPagePoint = s, this.distanceThreshold = c ? 0 : r, this.contextWindow = i || window;
    const u = Hs(t), l = Fe(u, this.transformPagePoint), { point: h } = l;
    this.history = [{ ...h, timestamp: H.now() }];
    const { onSessionStart: f } = n;
    f && f(t, Dn(l, this.history));
    const d = { passive: !0, capture: !0 };
    this.removeListeners = ee(me(this.contextWindow, "pointermove", this.handlePointerMove, d), me(this.contextWindow, "pointerup", this.handlePointerUp, d), me(this.contextWindow, "pointercancel", this.handlePointerUp, d)), a && this.startScrollTracking(a), c && (this.handlePointerMove(t, u), this.updatePoint());
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(t) {
    let n = t.parentElement;
    for (; n; ) {
      const s = getComputedStyle(n);
      (vr.has(s.overflowX) || vr.has(s.overflowY)) && this.scrollPositions.set(n, Mn(n)), n = n.parentElement;
    }
    this.scrollPositions.set(window, Mn(window)), this.removeScrollListeners = ee(
      // Capture listener catches element scroll events as they bubble
      Kt(window, "scroll", this.onElementScroll, {
        capture: !0
      }),
      // Direct window scroll listener (window scroll doesn't bubble)
      Kt(window, "scroll", this.onWindowScroll, {})
    );
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(t) {
    const n = this.scrollPositions.get(t);
    if (!n)
      return;
    const s = t === window, i = Mn(t), o = { x: i.x - n.x, y: i.y - n.y };
    o.x === 0 && o.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += o.x, this.lastMoveEventInfo.point.y += o.y) : this.history.length > 0 && (this.history[0].x -= o.x, this.history[0].y -= o.y), this.scrollPositions.set(t, i), z.update(this.updatePoint, !0));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    var t, n;
    (t = this.removeListeners) == null || t.call(this), (n = this.removeScrollListeners) == null || n.call(this), this.scrollPositions.clear(), ct(this.updatePoint);
  }
}
const Mn = (e) => e === window ? { x: window.scrollX, y: window.scrollY } : {
  x: e.scrollLeft,
  y: e.scrollTop
};
function Fe(e, t) {
  return t ? { point: t(e.point) } : e;
}
function Tr(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Dn({ point: e }, t) {
  return {
    point: e,
    delta: Tr(e, xa(t)),
    offset: Tr(e, Uh(t)),
    velocity: Wh(t, 0.1)
  };
}
function Uh(e) {
  return e[0];
}
function xa(e) {
  return e[e.length - 1];
}
function Wh(e, t) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let n = e.length - 1, s = null;
  const i = xa(e);
  for (; n >= 0 && (s = e[n], !(i.timestamp - s.timestamp > /* @__PURE__ */ it(t))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  s === e[0] && e.length > 2 && i.timestamp - s.timestamp > /* @__PURE__ */ it(t) * 2 && (s = e[1]);
  const o = /* @__PURE__ */ ut(i.timestamp - s.timestamp);
  if (o === 0)
    return { x: 0, y: 0 };
  const r = {
    x: (i.x - s.x) / o,
    y: (i.y - s.y) / o
  };
  return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r;
}
const _h = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Kh(e) {
  return _h.has(e.tagName) || e.isContentEditable === !0;
}
const $h = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Gh(e) {
  return $h.has(e.tagName) || e.isContentEditable === !0;
}
const yt = {
  x: !1,
  y: !1
};
function en() {
  return yt.x || yt.y;
}
function zh(e) {
  return e === "x" || e === "y" ? yt[e] ? null : (yt[e] = !0, () => {
    yt[e] = !1;
  }) : yt.x || yt.y ? null : (yt.x = yt.y = !0, () => {
    yt.x = yt.y = !1;
  });
}
function Hh(e, { min: t, max: n }, s) {
  return t !== void 0 && e < t ? e = s ? q(t, e, s.min) : Math.max(e, t) : n !== void 0 && e > n && (e = s ? q(n, e, s.max) : Math.min(e, n)), e;
}
function xr(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
  };
}
function Xh(e, { top: t, left: n, bottom: s, right: i }) {
  return {
    x: xr(e.x, n, i),
    y: xr(e.y, t, s)
  };
}
function Sr(e, t) {
  let n = t.min - e.min, s = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, s] = [s, n]), { min: n, max: s };
}
function Yh(e, t) {
  return {
    x: Sr(e.x, t.x),
    y: Sr(e.y, t.y)
  };
}
function qh(e, t) {
  let n = 0.5;
  const s = ot(e), i = ot(t);
  return i > s ? n = /* @__PURE__ */ kt(t.min, t.max - s, e.min) : s > i && (n = /* @__PURE__ */ kt(e.min, e.max - i, t.min)), Ct(0, 1, n);
}
function Zh(e, t) {
  const n = {};
  return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
const ts = 0.35;
function Jh(e = ts) {
  return e === !1 ? e = 0 : e === !0 && (e = ts), {
    x: wr(e, "left", "right"),
    y: wr(e, "top", "bottom")
  };
}
function wr(e, t, n) {
  return {
    min: Ar(e, t),
    max: Ar(e, n)
  };
}
function Ar(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
function br(e) {
  let t = "";
  for (const n of e.path) {
    n.scroll = void 0, n.updateScroll();
    const { scroll: s } = n;
    n !== e.root && s && (t += s.offset.x + "," + s.offset.y + ",");
  }
  return t;
}
const Qh = /* @__PURE__ */ new WeakMap();
class tf {
  constructor(t, n = () => t.getProps()) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = et(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t, this.readProps = n;
  }
  start(t, n = {}) {
    var u, l;
    if (((u = this.visualElement.presenceContext) == null ? void 0 : u.isPresent) === !1)
      return;
    const s = (h) => {
      n.snapToCursor && this.snapToCursor(h), this.stopAnimation();
    }, i = (h, f) => {
      var T, x;
      const { drag: d, dragConstraints: p, dragPropagation: g, onDragStart: m } = this.getProps();
      if (d && !g && ((T = this.openDragLock) == null || T.call(this), this.openDragLock = zh(d), !this.openDragLock))
        return;
      this.latestPointerEvent = h, this.latestPanInfo = f, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints();
      const { projection: y } = this.visualElement;
      y && (y.isAnimationBlocked = !0, y.target = void 0), vt((w) => {
        var C;
        let M = this.getAxisMotionValue(w).get() || 0;
        if (on(M) && (M = ks(M, this.visualElement.current) || 0), k.test(M))
          M = parseFloat(M);
        else if (bt.test(M)) {
          const v = (C = y == null ? void 0 : y.layout) == null ? void 0 : C.layoutBox[w];
          v && (M = ot(v) * (parseFloat(M) / 100));
        }
        this.originPoint[w] = M;
      }), this.point = typeof p == "function" && p(this), m && z.update(() => m(h, f), !1, !0), Yn(this.visualElement, "transform"), (x = this.visualElement.animationState) == null || x.setActive("whileDrag", !0);
    }, o = (h, f) => {
      this.latestPointerEvent = h, this.latestPanInfo = f;
      const { dragPropagation: d, dragDirectionLock: p, onDirectionLock: g, onDrag: m } = this.getProps();
      if (!d && !this.openDragLock)
        return;
      const { offset: y } = f;
      if (p && this.currentDirection === null) {
        if (this.currentDirection = nf(y), this.currentDirection === null)
          return;
        g && g(this.currentDirection);
      }
      this.updateAxis("x", y), this.updateAxis("y", y), this.point && this.point.move(), this.visualElement.render(), m && z.update(() => m(h, f), !1, !0);
    }, r = (h, f) => {
      this.latestPointerEvent = h, this.latestPanInfo = f, this.stop(h, f), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, a = () => {
      const { dragSnapToOrigin: h } = this.getProps();
      (h || this.constraints || this.point) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: c } = this.getProps();
    this.panSession = new Ta(t, {
      onSessionStart: s,
      onStart: i,
      onMove: o,
      onSessionEnd: r,
      resumeAnimation: a
    }, {
      ...n,
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: c,
      contextWindow: (l = this.visualElement.current) == null ? void 0 : l.ownerDocument.defaultView,
      element: this.visualElement.current
    });
  }
  /**
   * @param dragAxes - The axes to animate on release, if not the `drag`
   * prop's, e.g. when drag was disabled mid-gesture.
   */
  stop(t, n, s) {
    const i = t || this.latestPointerEvent, o = n || this.latestPanInfo, r = this.isDragging;
    if (this.cancel(), !r || !o || !i)
      return;
    const { velocity: a } = o;
    this.startAnimation(a, s);
    const { onDragEnd: c } = this.getProps();
    c && z.postRender(() => c(i, o));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    t && (t.isAnimationBlocked = !1), this.endPanSession(), !this.getProps().dragPropagation && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n == null || n.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   */
  endPanSession() {
    var t;
    (t = this.panSession) == null || t.end(), this.panSession = void 0;
  }
  updateAxis(t, n) {
    const { drag: s } = this.readProps();
    if (!n || !$t(t, s, this.currentDirection))
      return;
    const i = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + n[t];
    const r = this.constraints && this.constraints[t];
    r && (o = Hh(o, r, this.elastic[t])), this.point ? this.point[t] = o : i.set(o);
  }
  resolveConstraints() {
    const { dragConstraints: t, dragElastic: n } = this.getProps(), { projection: s } = this.visualElement, i = s && (s.layout || s.measure(!1)), o = this.constraints;
    le(t) ? (!this.constraints || this.scroll !== br(s)) && (this.constraints = this.resolveRefConstraints()) : t && i && typeof t == "object" ? this.constraints = Xh(i.layoutBox, t) : this.constraints = !1, this.elastic = Jh(n), o !== this.constraints && !le(t) && i && this.constraints && !this.hasMutatedConstraints && vt((r) => {
      this.constraints !== !1 && this.getAxisMotionValue(r) && (this.constraints[r] = Zh(i.layoutBox[r], this.constraints[r]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!le(t))
      return !1;
    const s = Pr(t), { projection: i } = this.visualElement;
    if (!i || !i.layout)
      return !1;
    this.scroll = br(i);
    const o = Dl(s, i.root, this.visualElement.getTransformPagePoint());
    let r = Yh(i.layout.layoutBox, i.removeElementScroll(o));
    if (n) {
      const a = n(bl(r));
      this.hasMutatedConstraints = !!a, a && (r = Zo(a));
    }
    return r;
  }
  startAnimation(t, n) {
    const { drag: s, dragMomentum: i, dragElastic: o, dragTransition: r, dragSnapToOrigin: a, onDragTransitionEnd: c } = this.getProps(), u = {
      bounceStiffness: o ? 200 : 1e6,
      bounceDamping: o ? 40 : 1e7,
      timeConstant: 750,
      restDelta: 1,
      restSpeed: 10,
      ...r
    }, l = (d) => i && !(this.point && a) && $t(d, n || s, this.currentDirection) ? t[d] : 0;
    if (this.point && !a)
      return this.point.release({ x: l("x"), y: l("y") }, u).then(c);
    const h = this.constraints || {}, f = vt((d) => {
      if (!$t(d, n || s, this.currentDirection))
        return;
      let p = h[d] || {};
      (a === !0 || a === d) && (p = { min: 0, max: 0 });
      const g = {
        type: "inertia",
        velocity: l(d),
        ...u,
        ...p
      };
      return this.startAxisValueAnimation(d, g);
    });
    return Promise.all(f).then(c);
  }
  startAxisValueAnimation(t, n) {
    const s = this.getAxisMotionValue(t);
    return Yn(this.visualElement, t), s.start(an(t, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    vt((t) => this.getAxisMotionValue(t).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`, i = this.readProps()[n];
    return i || this.visualElement.getValue(t, this.visualElement.latestValues[t] ?? 0);
  }
  /**
   * Measure the live box - projection.layout may or may not include the
   * drag transform, depending on when it was measured.
   */
  snapToCursor({ clientX: t, clientY: n }) {
    var a;
    const { drag: s } = this.getProps(), i = { x: t, y: n }, o = ((a = this.visualElement.getTransformPagePoint()) == null ? void 0 : a(i)) || i, r = this.visualElement.measureViewportBox();
    vt((c) => {
      if (!$t(c, s, this.currentDirection))
        return;
      const u = this.getAxisMotionValue(c), { min: l, max: h } = r[c];
      u.set((u.get() || 0) + o[c] - q(l, h, 0.5));
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    var a;
    if (!this.visualElement.current)
      return;
    const { drag: t, dragConstraints: n } = this.getProps(), { projection: s } = this.visualElement;
    if (!le(n) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const i = this.constraints, o = { x: 0, y: 0 };
    vt((c) => {
      const u = this.getAxisMotionValue(c).get();
      o[c] = qh({ min: u, max: u }, i[c]);
    });
    const { transformTemplate: r } = this.visualElement.getProps();
    this.visualElement.current.style.transform = r ? r({}, "") : "none", (a = s.root) == null || a.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), vt((c) => {
      const u = this.getAxisMotionValue(c);
      if (!$t(c, t, null) || !u.get())
        return;
      const { min: l, max: h } = this.constraints[c];
      u.set(q(l, h, o[c]));
    }), this.visualElement.render();
  }
  addListeners() {
    var u;
    if (!this.visualElement.current)
      return;
    Qh.set(this.visualElement, this);
    const t = this.visualElement.current, n = me(t, "pointerdown", (l) => {
      const { drag: h, dragListener: f = !0 } = this.getProps(), d = l.target, p = d !== t && Gh(d);
      h && f && !p && this.start(l);
    });
    let s;
    const i = () => {
      const { dragConstraints: l } = this.getProps(), h = le(l) && Pr(l);
      h && (this.constraints = this.resolveRefConstraints(), s || (s = ef(t, h, () => this.scalePositionWithinConstraints())));
    }, { projection: o } = this.visualElement, r = o.addEventListener("measure", i);
    o.layout || ((u = o.root) == null || u.updateScroll(), o.updateLayout()), z.read(i);
    const a = Kt(window, "resize", () => this.scalePositionWithinConstraints()), c = o.addEventListener("didUpdate", ({ delta: l, hasLayoutChanged: h }) => {
      this.isDragging && h && (vt((f) => {
        if (!$t(f, this.getProps().drag, this.currentDirection))
          return;
        const d = this.getAxisMotionValue(f);
        this.originPoint[f] += l[f].translate, d.set(d.get() + l[f].translate);
      }), this.visualElement.render());
    });
    return () => {
      a(), n(), r(), c(), s == null || s();
    };
  }
  getProps() {
    const t = this.readProps(), { dragElastic: n = ts, dragMomentum: s = !0 } = t;
    return { ...t, dragElastic: n, dragMomentum: s };
  }
}
function le(e) {
  return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
}
const Pr = (e) => "current" in e ? e.current : e;
function Mr(e) {
  let t = !0;
  return () => {
    if (t) {
      t = !1;
      return;
    }
    e();
  };
}
function ef(e, t, n) {
  const s = gr(e, Mr(n)), i = gr(t, Mr(n));
  return () => {
    s(), i();
  };
}
function $t(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function nf(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
function Sa(e, t) {
  const n = js(e), s = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: s.signal
  }, o = Os(() => s.abort());
  return [n, i, o];
}
function sf(e) {
  return !(e.pointerType === "touch" || en());
}
function rf(e, t, n = {}) {
  t = Bs(t);
  const [s, i, o] = Sa(e, n);
  return s.forEach((r) => {
    let a = !1, c = !1, u;
    const l = () => {
      r.removeEventListener("pointerleave", p);
    }, h = (m) => {
      u && (u(m), u = void 0), l();
    }, f = (m) => {
      a = !1, window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), c && (c = !1, h(m));
    }, d = () => {
      a = !0, window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", f, i);
    }, p = (m) => {
      if (m.pointerType !== "touch") {
        if (a) {
          c = !0;
          return;
        }
        h(m);
      }
    }, g = (m) => {
      if (!sf(m))
        return;
      c = !1;
      const y = t(r, m);
      typeof y == "function" && (u = y, r.addEventListener("pointerleave", p, i));
    };
    r.addEventListener("pointerenter", g, i), r.addEventListener("pointerdown", d, i);
  }), o;
}
const wa = (e, t) => t ? e === t ? !0 : wa(e, t.parentElement) : !1, es = /* @__PURE__ */ new WeakSet();
function Dr(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function Cn(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
}
const of = (e, t) => {
  let n = !1;
  const s = Dr(() => {
    n || es.has(e) || (n = !0, Cn(e, "down"));
  }), i = Dr(() => {
    n && (n = !1, Cn(e, "up"));
  });
  e.addEventListener("keydown", s, t), e.addEventListener("keyup", i, t), e.addEventListener("blur", () => {
    e.removeEventListener("keydown", s), e.removeEventListener("keyup", i), n && Cn(e, "cancel");
  }, { ...t, once: !0 });
};
function af(e) {
  return De(e) && !en();
}
const Cr = /* @__PURE__ */ new WeakSet(), cf = 100, uf = 8, Vr = (e, t, n) => Math.hypot(e.clientX - t.clientX, e.clientY - t.clientY) > n, Er = (e) => e.preventDefault();
function lf(e, t, n = {}) {
  t = Bs(t);
  const [s, i, o] = Sa(e, n), r = /* @__PURE__ */ new WeakMap(), a = (c) => {
    var dt;
    const u = c.currentTarget;
    if (!af(c) || Cr.has(c))
      return;
    n.stopPropagation && Cr.add(c);
    const { count: l = 1, countTimeout: h = 0.3, hold: f = 0, repeat: d } = n, p = H.now(), g = /* @__PURE__ */ it(f), m = /* @__PURE__ */ it(h);
    let y = r.get(u);
    y != null && y.expire(Vr(y.event, c, cf)) ? y = void 0 : y && (ct(y.expire), r.delete(u));
    const T = y ? y.count + 1 : 1, x = T >= l, w = x && (f || d);
    let M = !f, C = 0, v;
    if (es.add(u), y)
      v = y.handlers;
    else {
      const L = t(u, c);
      v = typeof L == "function" ? { onComplete: L } : L || {};
    }
    x && M && ((dt = v.onActive) == null || dt.call(v));
    const S = /* @__PURE__ */ it(d);
    let R = g || S, O = p + R, j = !0;
    const N = () => {
      var b, A, V;
      if (i.signal.aborted)
        return ct(N);
      let L = Math.min(1 - (O - H.now()) / R, 1);
      j && L < 1 && (L = 0), j = !1, (b = v.onHold) == null || b.call(v, L), !(L < 1) && (M ? (A = v.onRepeat) == null || A.call(v, ++C) : (M = !0, (V = v.onActive) == null || V.call(v)), d ? (j = !0, O += R = S) : ct(N));
    }, W = { ...i, capture: !0 }, Q = (L, b) => {
      var A;
      if (De(L))
        if (window.removeEventListener("pointerup", ht, W), window.removeEventListener("pointercancel", ft, W), window.removeEventListener("pointermove", Z, W), u.removeEventListener("contextmenu", Er), ct(N), es.delete(u), en() && (b = !1), b && !x) {
          const V = H.now(), D = (E) => {
            var F;
            const I = i.signal.aborted;
            if (I || E === !0 || H.now() - V > m)
              return ct(D), r.delete(u), I || ((F = v.onComplete) == null || F.call(v, L, { success: !1 })), !0;
          };
          r.set(u, {
            count: T,
            event: c,
            handlers: v,
            expire: D
          }), z.update(D, !0);
        } else
          (A = v.onComplete) == null || A.call(v, L, {
            success: b && M
          });
    }, ht = (L) => {
      Q(L, u === window || u === document || n.useGlobalTarget || wa(u, L.target));
    }, ft = (L) => {
      Q(L, !1);
    }, Z = (L) => {
      De(L) && ((d || !M) && Vr(c, L, uf) || l > 1 && en()) && ft(L);
    };
    window.addEventListener("pointerup", ht, W), window.addEventListener("pointercancel", ft, W), (w || l > 1) && window.addEventListener("pointermove", Z, W), w && (z.update(N, !0), u.addEventListener("contextmenu", Er, {
      ...i,
      passive: !1
    }));
  };
  return s.forEach((c) => {
    (n.useGlobalTarget ? window : c).addEventListener("pointerdown", a, i), Qt(c) && (c.addEventListener("focus", () => of(c, i), i), !Kh(c) && !c.hasAttribute("tabindex") && (c.tabIndex = 0));
  }), o;
}
class Lt {
  constructor(t) {
    this.isMounted = !1, this.node = t;
  }
  update() {
  }
}
const Aa = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), ba = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function hf(e, t, n, s) {
  ga(e, t, void 0, s);
  for (const i in t.attrs)
    e.setAttribute(Aa.has(i) ? i : be(i), t.attrs[i]);
}
function Pa(e, t, n) {
  const s = zs(e, t, n);
  for (const i in e)
    if (i !== "children" && (st(e[i]) || st(t[i]))) {
      const o = wt.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
      s[o] = e[i];
    }
  return s;
}
class ff extends ma {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = et;
  }
  getBaseTargetFromProps(t, n) {
    return lt.has(n) ? super.getBaseTargetFromProps(t, n) ?? we(n) : t[n];
  }
  /**
   * An independent transform's origin is never read from the DOM, so it
   * starts from its latest or default value and renders on mount.
   */
  getDefaultValue(t) {
    return lt.has(t) ? this.latestValues[t] ?? we(t) : void 0;
  }
  readValueFromInstance(t, n) {
    if (lt.has(n)) {
      const s = Po(n);
      return s && s.default || 0;
    }
    if (_s.includes(n)) {
      const i = getComputedStyle(t)[n];
      if (typeof i == "string" && i)
        return i.trim();
    }
    return n = Aa.has(n) ? n : be(n), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Pa(t, n, s);
  }
  build(t, n, s) {
    Yo(t, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(t, n, s, i) {
    hf(t, n, s, i);
  }
  mount(t) {
    this.isSVGTag = ba(t.tagName), super.mount(t);
  }
}
function Ma(e, t) {
  if (!Array.isArray(t))
    return !1;
  const n = t.length;
  if (n !== e.length)
    return !1;
  for (let s = 0; s < n; s++)
    if (t[s] !== e[s])
      return !1;
  return !0;
}
const df = [...un].reverse(), Rr = (e) => (e == null ? void 0 : e.out) === !0 ? e : e == null ? void 0 : e.out;
function pf(e) {
  let t = (a) => Promise.all(a.map(({ animation: c, options: u }) => nl(e, c, u))), n = kr(), s = !0, i = !1;
  function o(a) {
    var M;
    const { props: c, parent: u, manuallyAnimateOnMount: l } = e, { initial: h } = c, f = s || i, d = [], p = (C = h) => {
      var v;
      return typeof C != "boolean" && Nt(e, Array.isArray(C) ? C[0] : C, (v = e.presenceContext) == null ? void 0 : v.custom) || void 0;
    }, g = /* @__PURE__ */ new Map();
    let m = {}, y = 1 / 0, T = e;
    do
      T = T.props.inherit !== !1 && T.parent;
    while (T && !T.isControllingVariants);
    const x = f && Rr((M = p(h ?? (T && T.props.initial))) == null ? void 0 : M.transition);
    if (df.forEach((C, v) => {
      var V, D;
      const S = n[C], R = c[C], O = T && T.props[C], j = R !== void 0 ? R : Me(O) || O === !1 ? O : void 0, N = Me(j), W = C === a ? S.isActive : null, Q = N && R === void 0 && !(f && l);
      if (S.protectedKeys = { ...m }, !S.isActive && W === null || !j && !S.prevProp || cn(j) || typeof j == "boolean")
        return;
      if (W === !1 && (y = v), C === "exit" && S.isActive && W !== !0) {
        m = {
          ...m,
          ...S.prevResolvedValues
        };
        return;
      }
      const ht = mf(S.prevProp, j);
      let ft = ht || N && (W && !Q || v > y), Z = !1;
      const dt = Array.isArray(j) ? j : [j];
      let L = {}, b;
      if (W !== !1)
        for (const E of dt) {
          const { transition: I, transitionEnd: F, ...G } = Nt(e, E, No(e, C)) || {};
          L = {
            ...L,
            ...G,
            ...F
          }, b = Rr(I) || b;
        }
      const { prevResolvedValues: A } = S;
      for (const E in { ...A, ...L }) {
        if (E in m)
          continue;
        const I = L[E], F = A[E], G = Array.isArray(I) && Array.isArray(F) ? !Ma(I, F) || ht : I !== F;
        let U;
        if (G && I == null)
          g.has(E) || g.set(E, S.prevOut);
        else if (G || I !== void 0 && g.has(E)) {
          ft = !0, U = g.get(E) || x, g.delete(E) && (Z = !0), S.needsAnimating[E] = !0;
          const _ = e.getValue(E);
          _ && (_.liveStyle = !1);
        } else
          S.protectedKeys[E] = !0;
        S.out[E] = U;
      }
      if (S.prevProp = j, S.prevResolvedValues = L, S.prevOut = b, S.isActive && (m = { ...m, ...L }), ft && (!(Q && ht) || Z))
        for (const E of dt) {
          const I = { type: C };
          if (typeof E == "string" && f && l && (u != null && u.enteringChildren)) {
            const F = (D = (V = Nt(u, E)) == null ? void 0 : V.transition) == null ? void 0 : D.delayChildren;
            I.delay = Bo(u.enteringChildren, e, F);
          }
          d.push({ animation: E, options: I });
        }
    }), g.size) {
      const C = {}, v = p();
      let S = v == null ? void 0 : v.transition;
      g.forEach((R, O) => {
        R && (S = {
          ...S || e.getDefaultTransition(),
          [O]: R
        });
        const j = e.getValue(O);
        j && (j.liveStyle = !0);
        const N = v && !Array.isArray(h) ? v[O] : void 0, W = e.getBaseTargetFromProps(c, O);
        C[O] = (N !== void 0 ? N : W !== void 0 && !st(W) ? W : e.initialValues[O] === void 0 ? e.baseTarget[O] : void 0) ?? null;
      }), S && (C.transition = S), d.push({ animation: C });
    }
    const w = f && e.blockInitialAnimation || s && !l && (c.initial === !1 || c.initial === c.animate);
    return s = i = !1, !w && d.length ? t(d) : Promise.resolve();
  }
  function r(a, c) {
    var l;
    if (n[a].isActive === c)
      return Promise.resolve();
    (l = e.variantChildren) == null || l.forEach((h) => {
      var f;
      return (f = h.animationState) == null ? void 0 : f.setActive(a, c);
    }), n[a].isActive = c;
    const u = o(a);
    for (const h in n)
      n[h].protectedKeys = {};
    return u;
  }
  return {
    animateChanges: o,
    setActive: r,
    /**
     * Allows tests to inject a mocked animate function.
     * @internal
     */
    setAnimateFunction: (a) => {
      t = a(e);
    },
    getState: () => n,
    reset: () => {
      n = kr(), i = !0;
    }
  };
}
function mf(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !Ma(t, e) : !1;
}
function kr() {
  const e = {};
  for (const t of un)
    e[t] = {
      isActive: t === "animate",
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {},
      out: {}
    };
  return e;
}
function Lr(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function gf(...e) {
  return (t) => {
    let n = !1;
    const s = e.map((i) => {
      const o = Lr(i, t);
      return !n && typeof o == "function" && (n = !0), o;
    });
    if (n)
      return () => {
        for (let i = 0; i < s.length; i++) {
          const o = s[i];
          typeof o == "function" ? o() : Lr(e[i], null);
        }
      };
  };
}
function yf(...e) {
  return P.useCallback(gf(...e), e);
}
const Ir = (e) => {
  const { width: t, height: n } = (e == null ? void 0 : e.getBoundingClientRect()) || {};
  return [
    t / (e == null ? void 0 : e.offsetWidth) || 1,
    n / (e == null ? void 0 : e.offsetHeight) || 1
  ];
}, Da = (e) => {
  var r;
  let { left: t, top: n } = e.getBoundingClientRect(), s = e;
  for (; s = s.parentElement || ((r = s.parentNode) == null ? void 0 : r.host); ) {
    const { scrollLeft: a, scrollTop: c } = s;
    if (a || c) {
      const [u, l] = Ir(s);
      t += a * u, n += c * l;
    }
    if (getComputedStyle(s).position === "fixed")
      break;
  }
  const [i, o] = Ir(e.offsetParent);
  return [t / i, n / o];
};
class vf extends P.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.getElement();
    if (Qt(n) && t.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const s = n.offsetParent, i = Qt(s) && s.offsetWidth || 0, o = Qt(s) && s.offsetHeight || 0, r = getComputedStyle(n), a = this.props.sizeRef.current;
      a.height = parseFloat(r.height), a.width = parseFloat(r.width), a.top = n.offsetTop, a.left = n.offsetLeft, a.right = i - a.width - a.left, a.bottom = o - a.height - a.top, a.direction = r.direction, a.point = Da(n);
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function Tf({ children: e, isPresent: t, anchorX: n, anchorY: s, root: i, pop: o, popNode: r }) {
  var g;
  const a = P.useId(), c = P.useRef(null), u = P.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: l } = P.useContext(is), h = o !== !1 ? ((g = e.props) == null ? void 0 : g.ref) ?? (e == null ? void 0 : e.ref) : void 0, f = yf(c, h), d = () => {
    var m;
    return c.current || ((m = r == null ? void 0 : r.current) == null ? void 0 : m.current);
  }, p = (m) => {
    const { width: y, height: T, top: x, left: w, right: M, bottom: C, direction: v } = u.current, S = v === "rtl", R = n === "left" ? S ? `right:${M}` : `left:${w}` : S ? `left:${w}` : `right:${M}`, O = s === "bottom" ? `bottom:${C}` : `top:${x}`;
    m == null || m.insertRule(`[data-motion-pop-id="${a}"]{position:absolute!important;width:${y}px!important;height:${T}px!important;${R}px!important;${O}px!important}`);
  };
  return P.useInsertionEffect(() => {
    const { width: m, height: y } = u.current, T = d();
    if (t || o === !1 || !T || !m || !y)
      return;
    T.dataset.motionPopId = a;
    const x = T.ownerDocument, w = x.createElement("style");
    l && (w.nonce = l);
    const M = i ?? x.head;
    M.appendChild(w), p(w.sheet);
    let C = 0, v = 0;
    return Pe.setup(() => {
      const [S, R] = Da(T);
      C = u.current.point[0] - S, v = u.current.point[1] - R;
    }), Pe.read(() => {
      const { sheet: S } = w;
      if (!S || !C && !v)
        return;
      const R = u.current;
      R.left += C, R.right -= C, R.top += v, R.bottom -= v, S.deleteRule(0), p(S);
    }), () => {
      T.removeAttribute("data-motion-pop-id"), M.contains(w) && M.removeChild(w);
    };
  }, [t]), K.jsx(vf, { isPresent: t, getElement: d, sizeRef: u, pop: o, children: o === !1 ? e : P.cloneElement(e, { ref: f }) });
}
const xf = ({ children: e, initial: t, isPresent: n, onExitComplete: s, custom: i, presenceAffectsLayout: o, mode: r, anchorX: a, anchorY: c, root: u }) => {
  const l = sn(Sf), h = P.useId(), f = P.useRef(), d = P.useRef(n), p = P.useRef(s);
  ye(() => {
    d.current = n, p.current = s;
  });
  let g = !0, m = P.useMemo(() => (g = !1, {
    id: h,
    initial: t,
    isPresent: n,
    custom: i,
    onExitComplete: (y) => {
      l.set(y, !0);
      for (const T of l.values())
        if (!T)
          return;
      s && s();
    },
    register: (y, T) => {
      var x, w;
      return l.set(y, !1), T && ((w = (x = T.parent) == null ? void 0 : x.presenceContext) == null ? void 0 : w.id) !== h && (f.current = T), () => {
        var M;
        l.delete(y), !d.current && !l.size && ((M = p.current) == null || M.call(p));
      };
    }
  }), [n, l, s]);
  return o && g && (m = { ...m }), P.useMemo(() => {
    l.forEach((y, T) => l.set(T, !1));
  }, [n]), P.useEffect(() => {
    !n && !l.size && s && s();
  }, [n]), e = K.jsx(Tf, { pop: r === "popLayout", isPresent: n, anchorX: a, anchorY: c, root: u, popNode: f, children: e }), K.jsx(rn.Provider, { value: m, children: e });
};
function Sf() {
  return /* @__PURE__ */ new Map();
}
function Ca(e = !0) {
  const t = P.useContext(rn);
  if (t === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: i } = t, o = P.useId();
  P.useEffect(() => {
    if (e)
      return i(o);
  }, [e]);
  const r = P.useCallback(() => e && s && s(o), [o, s, e]);
  return !n && s ? [!1, r] : [!0];
}
const he = (e) => e.key || "";
function Fr(e) {
  const t = [];
  return P.Children.forEach(e, (n) => {
    P.isValidElement(n) && t.push(n);
  }), t;
}
const wf = ({ children: e, custom: t, initial: n = !0, onExitComplete: s, presenceAffectsLayout: i = !0, mode: o = "sync", propagate: r = !1, anchorX: a = "left", anchorY: c = "top", root: u }) => {
  const [l, h] = Ca(r), f = P.useMemo(() => Fr(e), [e]), d = r && !l ? [] : f.map(he), p = P.useRef(!0), g = sn(() => /* @__PURE__ */ new Map()), m = P.useRef(/* @__PURE__ */ new Set()), [y, T] = P.useState(f), [x, w] = P.useState(f);
  ye(() => {
    r && !l && !x.length && (h == null || h());
  }, [l, r, x.length, h]);
  const M = P.useRef();
  P.useEffect(() => () => {
    const S = M.current;
    M.current = void 0, S == null || S();
  }, [x]), ye(() => {
    p.current = !1;
    for (let S = 0; S < x.length; S++) {
      const R = he(x[S]);
      d.includes(R) ? (g.delete(R), m.current.delete(R)) : g.get(R) !== !0 && g.set(R, !1);
    }
  }, [x, d.length, d.join("-")]);
  const C = [];
  if (f !== y) {
    let S = [...f], R = 0;
    for (const O of x) {
      const j = d.indexOf(he(O));
      j === -1 ? (S.splice(R++, 0, O), C.push(O)) : R = j + C.length + 1;
    }
    return C.every((O) => g.get(he(O))) ? S = f : o === "wait" && (S = C), w(Fr(S)), T(f), null;
  }
  const { forceRender: v } = P.useContext(rs);
  return K.jsx(K.Fragment, { children: x.map((S) => {
    const R = he(S), O = r && !l ? !1 : f === x || d.includes(R), j = () => {
      if (m.current.has(R))
        return;
      if (g.has(R))
        m.current.add(R), g.set(R, !0);
      else
        return;
      let N = !0;
      g.forEach((W) => {
        W || (N = !1);
      }), N && (v == null || v(), T([]), r && (h == null || h()), M.current = s);
    };
    return K.jsx(xf, { isPresent: O, initial: !p.current || n ? void 0 : !1, custom: t, presenceAffectsLayout: i, mode: o, root: u, onExitComplete: O ? void 0 : j, anchorX: a, anchorY: c, children: S }, R);
  }) });
}, Va = /* @__PURE__ */ P.createContext({
  strict: !1
}), Or = {
  animation: ["variants", ...un],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let Br = !1;
function Af() {
  if (Br)
    return;
  const e = {};
  for (const t in Or)
    e[t] = {
      isEnabled: (n) => Or[t].some((s) => !!n[s])
    };
  pa(e), Br = !0;
}
function Ea() {
  return Af(), Mh();
}
function bf(e) {
  const t = Ea();
  for (const n in e)
    t[n] = {
      ...t[n],
      ...e[n]
    };
  pa(t);
}
const hn = /* @__PURE__ */ P.createContext({});
function Pf(e, t) {
  if (ln(e)) {
    const { initial: n, animate: s } = e;
    return {
      initial: n === !1 || Me(n) ? n : void 0,
      animate: Me(s) ? s : void 0
    };
  }
  return e.inherit !== !1 ? t : {};
}
function Mf(e) {
  const { initial: t, animate: n } = Pf(e, P.useContext(hn));
  return P.useMemo(() => ({ initial: t, animate: n }), [jr(t), jr(n)]);
}
function jr(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const Xs = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Ra(e, t, n) {
  for (const s in t)
    !st(t[s]) && !ya(s, n) && (e[s] = t[s]);
}
function Df({ transformTemplate: e }, t) {
  return P.useMemo(() => {
    const n = Xs();
    return Ws(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function Cf(e, t) {
  const n = e.style || {}, s = {};
  return Ra(s, n, e), Object.assign(s, Df(e, t)), s;
}
function Vf(e, t) {
  const n = {}, s = Cf(e, t);
  return e.drag && e.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
const ka = () => ({
  ...Xs(),
  attrs: {}
});
function Ef(e, t, n, s) {
  const i = P.useMemo(() => {
    const o = ka();
    return Yo(o, t, ba(s), e.transformTemplate, e.style), {
      ...o.attrs,
      style: { ...o.style }
    };
  }, [t]);
  if (e.style) {
    const o = {};
    return Ra(o, e.style, e), { ...i, style: { ...o, ...i.style } };
  }
  return i;
}
const Rf = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "tap",
  "propagate",
  "ignoreStrict",
  "viewport",
  "pinch"
]);
function nn(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || Rf.has(e);
}
function kf(e, t) {
  return e.startsWith("on") ? !nn(e) : (t == null ? void 0 : t(e)) ?? !nn(e);
}
function Lf(e, t, n, s) {
  const i = {};
  for (const o in e)
    o === "values" && typeof e.values == "object" || st(e[o]) || (kf(o, s) || n === !0 && nn(o) || !t && !nn(o) || // If trying to use native HTML drag events, forward drag listeners
    e.draggable && o.startsWith("onDrag")) && (i[o] = e[o]);
  return i;
}
const If = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function Ys(e) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof e != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    e.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(If.indexOf(e) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(e))
    )
  );
}
function Ff(e, t, n, { latestValues: s }, i, o = !1, r, a) {
  const u = (r ?? Ys(e) ? Ef : Vf)(t, s, i, e), l = Lf(t, typeof e == "string", o, a), h = e !== P.Fragment ? { ...l, ...u, ref: n } : {}, { children: f } = t, d = P.useMemo(() => st(f) ? f.get() : f, [f]);
  return P.createElement(e, {
    ...h,
    children: d
  });
}
function Of({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, s, i) {
  return {
    latestValues: Bf(n, s, i, e),
    renderState: t()
  };
}
function Bf(e, t, n, s) {
  const i = {}, o = s(e, {});
  for (const f in o)
    i[f] = Ne(o[f]);
  let { initial: r, animate: a } = e;
  const c = ln(e), u = fa(e);
  t && u && !c && e.inherit !== !1 && (r === void 0 && (r = t.initial), a === void 0 && (a = t.animate));
  let l = n ? n.initial === !1 : !1;
  l = l || r === !1;
  const h = l ? a : r;
  if (h && typeof h != "boolean" && !cn(h)) {
    const f = Array.isArray(h) ? h : [h];
    for (let d = 0; d < f.length; d++) {
      const p = jo(e, f[d]);
      if (p) {
        const { transitionEnd: g, transition: m, ...y } = p;
        for (const T in y) {
          let x = y[T];
          if (Array.isArray(x)) {
            const w = l ? x.length - 1 : 0;
            x = x[w];
          }
          x !== null && (i[T] = x);
        }
        for (const T in g)
          i[T] = g[T];
      }
    }
  }
  return i;
}
const La = (e) => (t, n) => {
  const s = P.useContext(hn), i = P.useContext(rn), o = () => Of(e, t, s, i);
  return n ? o() : sn(o);
}, jf = /* @__PURE__ */ La({
  scrapeMotionValuesFromProps: zs,
  createRenderState: Xs
}), Nf = /* @__PURE__ */ La({
  scrapeMotionValuesFromProps: Pa,
  createRenderState: ka
}), Uf = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function Wf(e, t, n) {
  const s = P.useRef(n);
  P.useInsertionEffect(() => {
    s.current = n;
  });
  const i = P.useRef(null);
  return P.useCallback((o) => {
    var a;
    o && ((a = e.onMount) == null || a.call(e, o)), t && (o ? t.mount(o) : t.unmount());
    const r = s.current;
    if (typeof r == "function")
      if (o) {
        const c = r(o);
        typeof c == "function" && (i.current = c);
      } else i.current ? (i.current(), i.current = null) : r(o);
    else r && (r.current = o);
  }, [t]);
}
const Ia = /* @__PURE__ */ P.createContext({});
function _f(e, t, n, s, i, o) {
  var T, x;
  const { visualElement: r } = P.useContext(hn), a = P.useContext(Va), c = P.useContext(rn), u = P.useContext(is), l = u.reducedMotion, h = u.skipAnimations, f = P.useRef(null), d = P.useRef(!1);
  s = s || a.renderer, !f.current && s && (f.current = s(e, {
    visualState: t,
    parent: r,
    props: n,
    presenceContext: c,
    blockInitialAnimation: c ? c.initial === !1 : !1,
    reducedMotionConfig: l,
    skipAnimations: h,
    isSVG: o
  }), d.current && f.current && (f.current.manuallyAnimateOnMount = !0));
  const p = f.current, g = P.useContext(Ia);
  p && !p.projection && i && (p.type === "html" || p.type === "svg") && i.create(p, n, g), P.useInsertionEffect(() => {
    p && p.props !== n && p.update(n, c);
  });
  const m = n[Uo], y = P.useRef(!!m && typeof window < "u" && !((T = window.MotionHandoffIsComplete) != null && T.call(window, m)) && ((x = window.MotionHasOptimisedAnimation) == null ? void 0 : x.call(window, m)));
  return ye(() => {
    var w;
    !d.current || !p || ((w = p.animationState) == null || w.animateChanges(), p.enteringChildren = void 0);
  }, []), ye(() => {
    d.current = !0, p && (window.MotionIsMounted = !0, p.updateFeatures(), p.scheduleRenderMicrotask(), y.current && p.animationState && p.animationState.animateChanges());
  }), P.useEffect(() => {
    p && (!y.current && p.animationState && p.animationState.animateChanges(), y.current && (queueMicrotask(() => {
      var w;
      (w = window.MotionHandoffMarkAsComplete) == null || w.call(window, m);
    }), y.current = !1), p.enteringChildren = void 0);
  }), p;
}
function Vn(e, { forwardMotionProps: t = !1, type: n } = {}, s, i) {
  s && bf(s);
  const o = n ? n === "svg" : Ys(e), r = o ? Nf : jf;
  function a(u, l) {
    var T, x;
    let h;
    const f = Kf(u);
    sn(() => {
      var w, M;
      return !!((M = (w = We.current) == null ? void 0 : w.sharedNodes.get(f)) != null && M.lead) && u.initial;
    }) && (u = { ...u, initial: !1 });
    const d = {
      ...P.useContext(is),
      ...u,
      layoutId: f
    }, { isStatic: p, isValidProp: g } = d, m = Mf(u), y = r(u, p);
    if (!p && typeof window < "u") {
      $f();
      const w = Gf(d);
      m.visualElement = _f(e, y, d, i, w.ProjectionNode, o), (w.isEnabled || (x = (T = m.visualElement) == null ? void 0 : T.projection) != null && x.options.layoutId) && (h = w.MeasureLayout);
    }
    return K.jsxs(hn.Provider, { value: m, children: [h && m.visualElement ? K.jsx(h, { visualElement: m.visualElement, ...d }) : null, Ff(e, u, Wf(y, m.visualElement, l), y, p, t, o, g)] });
  }
  a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const c = P.forwardRef(a);
  return c[Uf] = e, c;
}
function Kf({ layoutId: e }) {
  const t = P.useContext(rs).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function $f(e, t) {
  P.useContext(Va).strict;
}
function Gf(e) {
  const t = Ea(), { drag: n, layout: s } = t;
  if (!n && !s)
    return {};
  const i = { ...n, ...s };
  return {
    MeasureLayout: i.MeasureLayout,
    isEnabled: (n == null ? void 0 : n.isEnabled(e)) || (s == null ? void 0 : s.isEnabled(e)),
    ProjectionNode: i.ProjectionNode
  };
}
function zf(e, t) {
  if (typeof Proxy > "u")
    return Vn;
  const n = /* @__PURE__ */ new Map(), s = (o, r) => Vn(o, r, e, t), i = (o, r) => s(o, r);
  return new Proxy(i, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (o, r) => r === "create" ? s : (n.has(r) || n.set(r, Vn(r, void 0, e, t)), n.get(r))
  });
}
const Hf = (e, t) => t.isSVG ?? Ys(e) ? new ff(t) : new Vh(t, {
  allowProjection: e !== P.Fragment
});
class Xf extends Lt {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(t) {
    super(t), t.animationState || (t.animationState = pf(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    cn(t) && (this.unmountControls = t.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    var t;
    this.node.getProps().animate !== ((t = this.node.prevProps) == null ? void 0 : t.animate) && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    this.node.animationState.reset(), (t = this.unmountControls) == null || t.call(this);
  }
}
let Yf = 0;
class qf extends Lt {
  constructor() {
    super(...arguments), this.id = Yf++;
  }
  update() {
    var r;
    const { presenceContext: t, animationState: n } = this.node;
    if (!t || !n)
      return;
    const { isPresent: s, onExitComplete: i } = t;
    if (s === !this.exit)
      return;
    if (s) {
      if (this.exit === !0) {
        const { initial: a } = this.node.getProps();
        if (a && !Array.isArray(a)) {
          const { transition: c, transitionEnd: u, ...l } = Nt(this.node, a) || {};
          for (const h in l)
            (r = this.node.getValue(h)) == null || r.jump(l[h]);
        }
        this.node.blockInitialAnimation = !1, n.reset(), n.animateChanges();
      } else
        n.setActive("exit", !1);
      this.exit = void 0;
      return;
    }
    const o = this.exit = n.setActive("exit", !0);
    i && o.then(() => {
      this.exit === o && (this.exit = !0, i(this.id));
    });
  }
  mount() {
    const { register: t } = this.node.presenceContext || {};
    t && (this.unmount = t(this.id, this.node)), this.update();
  }
  unmount() {
  }
}
const Zf = {
  animation: {
    Feature: Xf
  },
  exit: {
    Feature: qf
  }
};
class Jf extends Lt {
  constructor(t) {
    super(t), this.removeGroupControls = xt, this.removeListeners = xt, this.controls = new tf(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || xt;
  }
  update() {
    const { dragControls: t, drag: n } = this.node.getProps(), { dragControls: s, drag: i } = this.node.prevProps || {};
    t !== s && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls))), i && !n && this.controls.stop(void 0, void 0, i);
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const En = (e) => (t, n) => {
  e && z.update(() => e(t, n), !1, !0);
};
class Qf extends Lt {
  constructor() {
    super(...arguments), this.removePointerDownListener = xt;
  }
  onPointerDown(t) {
    var n;
    this.session = new Ta(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      // Fixes https://github.com/motiondivision/motion/issues/2270
      contextWindow: (n = this.node.current) == null ? void 0 : n.ownerDocument.defaultView
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: n, onPan: s, onPanEnd: i } = this.node.getProps();
    return {
      onSessionStart: En(t),
      onStart: En(n),
      onMove: En(s),
      onEnd: (o, r) => {
        delete this.session, i && z.postRender(() => i(o, r));
      }
    };
  }
  mount() {
    this.removePointerDownListener = me(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    var t;
    (t = this.session) == null || t.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    var t;
    this.removePointerDownListener(), (t = this.session) == null || t.end();
  }
}
let Rn = !1;
const Nr = ({ layout: e, layoutDependency: t, layoutAnchor: n }) => ({
  layout: e,
  layoutDependency: t,
  layoutAnchor: n,
  animationType: typeof e == "string" ? e : "both"
}), Ur = (e, t) => {
  const { snapshot: n } = e, s = e.getStack();
  s == null || s.remove(e);
  const i = s == null ? void 0 : s.lead;
  if ((s == null ? void 0 : s.prevLead) === e && i.resumeFrom === e && (i.resumeFrom = i.currentAnimation = e.resumingFrom = void 0), e.options.layoutId = t, !t) {
    e.needsShow = !0;
    return;
  }
  return e.root.registerSharedNode(t, e), () => {
    const { resumeFrom: o } = e;
    (o == null ? void 0 : o.isPresent) !== !1 && e.getStack().members.includes(o) && (o.hide(), e.resumeFrom = void 0, e.snapshot = n);
  };
};
class td extends P.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    var r, a, c;
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: s, layoutId: i } = this.props, { projection: o } = t;
    o && ((r = n.group) == null || r.add(o), i && ((a = s == null ? void 0 : s.register) == null || a.call(s, o)), Rn && o.root.didUpdate(), o.options.layoutId !== i && ((c = Ur(o, i)) == null || c()), o.addEventListener("animationComplete", () => this.safeToRemove()), o.setOptions({
      ...o.options,
      ...Nr(this.props),
      onExitComplete: () => this.safeToRemove()
    })), Ue.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: n, layoutId: s, visualElement: i, drag: o, isPresent: r } = this.props, { projection: a } = i;
    return a && (a.isPresent = r, this.takeOver = t.layoutId !== s ? (a.willUpdate(), Ur(a, s)) : void 0, a.setOptions({
      ...a.options,
      ...Nr(this.props)
    }), Rn = !0, o || t.layoutDependency !== n || n === void 0 || t.isPresent !== r ? a.willUpdate() : this.safeToRemove(), t.isPresent !== r && (r ? a.promote() : a.relegate() || z.postRender(() => {
      var c;
      (c = a.getStack()) != null && c.members.length || this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    var n;
    const { projection: t } = this.props.visualElement;
    t && ((n = this.takeOver) == null || n.call(this), t.root.didUpdate(), Pe.postRender(() => {
      !t.currentAnimation && t.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    var o, r;
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: i } = t;
    Rn = !0, i && (i.scheduleCheckAfterUnmount(), (o = n.group) == null || o.remove(i), (r = s == null ? void 0 : s.deregister) == null || r.call(s, i));
  }
  safeToRemove() {
    var t, n;
    (n = (t = this.props).safeToRemove) == null || n.call(t);
  }
  render() {
    return null;
  }
}
function Fa(e) {
  const [t, n] = Ca(), s = P.useContext(rs);
  return K.jsx(td, { ...e, layoutGroup: s, switchLayoutGroup: P.useContext(Ia), isPresent: t, safeToRemove: n });
}
const ed = {
  pan: {
    Feature: Qf
  },
  drag: {
    Feature: Jf,
    ProjectionNode: la,
    MeasureLayout: Fa
  }
};
function ns(e, t, n, s, i) {
  const { props: o } = e, r = "while" + n;
  !i && e.animationState && o[r] && e.animationState.setActive(r, s === "Start");
  const a = o["on" + n + s];
  a && z.postRender(() => a(t, Hs(t)));
}
class nd extends Lt {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = rf(t, (n, s) => (ns(this.node, s, "Hover", "Start"), (i) => ns(this.node, i, "Hover", "End"))));
  }
  unmount() {
  }
}
class sd extends Lt {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = ee(Kt(this.node.current, "focus", () => this.onFocus()), Kt(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function kn(e, t, n, s) {
  e.current instanceof HTMLButtonElement && e.current.disabled || ns(e, t, "Tap", n, s);
}
class id extends Lt {
  constructor() {
    super(...arguments), this.options = {};
  }
  mount() {
    const { current: t } = this.node;
    t && (this.update(), this.unmount = lf(t, (n, s) => (kn(this.node, s, "Start"), {
      onComplete: (i, { success: o }) => kn(this.node, i, o ? "" : "Cancel"),
      onRepeat: () => kn(this.node, s, "", !0)
    }), this.options));
  }
  update() {
    const { options: t, node: n } = this, { globalTapTarget: s, propagate: i, tap: o } = n.props;
    for (const r in t)
      delete t[r];
    Object.assign(t, o, {
      useGlobalTarget: s,
      stopPropagation: (i == null ? void 0 : i.tap) === !1
    });
  }
  unmount() {
  }
}
const ss = /* @__PURE__ */ new WeakMap(), Ln = /* @__PURE__ */ new WeakMap(), rd = (e) => {
  const t = ss.get(e.target);
  t && t(e);
}, od = (e) => {
  e.forEach(rd);
};
function ad({ root: e, ...t }) {
  const n = e || document;
  Ln.has(n) || Ln.set(n, {});
  const s = Ln.get(n), i = JSON.stringify(t);
  return s[i] || (s[i] = new IntersectionObserver(od, { root: e, ...t })), s[i];
}
function cd(e, t, n) {
  const s = ad(t);
  return ss.set(e, n), s.observe(e), () => {
    ss.delete(e), s.unobserve(e);
  };
}
const ud = {
  some: 0,
  all: 1
};
class ld extends Lt {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var c;
    (c = this.stopObserver) == null || c.call(this);
    const { viewport: t = {} } = this.node.getProps(), { root: n, margin: s, amount: i = "some", once: o } = t, r = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof i == "number" ? i : ud[i]
    }, a = (u) => {
      const { isIntersecting: l } = u;
      if (this.isInView === l || (this.isInView = l, o && !l && this.hasEnteredView))
        return;
      l && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", l);
      const { onViewportEnter: h, onViewportLeave: f } = this.node.getProps(), d = l ? h : f;
      d && d(u);
    };
    this.stopObserver = cd(this.node.current, r, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(hd(t, n)) && this.startObserver();
  }
  unmount() {
    var t;
    (t = this.stopObserver) == null || t.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function hd({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const fd = {
  inView: {
    Feature: ld
  },
  tap: {
    Feature: id
  },
  focus: {
    Feature: sd
  },
  hover: {
    Feature: nd
  }
}, dd = {
  layout: {
    ProjectionNode: la,
    MeasureLayout: Fa
  }
}, pd = /* @__PURE__ */ Object.assign({}, Zf, fd, ed, dd), md = /* @__PURE__ */ zf(pd, Hf);
function Oa() {
  !Gs.current && da();
  const [e] = P.useState(Qe.current);
  return e;
}
function qs(e) {
  return typeof e == "object" && !Array.isArray(e);
}
function Ba(e, t, n, s) {
  return e == null ? [] : typeof e == "string" && qs(t) ? js(e, n, s) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((i) => i != null) : [e];
}
function gd(e, t, n) {
  return e * (t + 1) + n * t;
}
function ja(e, t) {
  if (t.has(e))
    return t.get(e);
  const [, n, s] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
  return t.has(n) ? Math.max(0, t.get(n) + parseFloat(s)) : void 0;
}
function yd(e, t, n, s) {
  return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : ja(t, s) ?? e;
}
function vd(e, t, n) {
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    i.at > t && i.at < n && (Ut(e, i), s--);
  }
}
function Td(e, t, n, s, i, o) {
  vd(e, i, o);
  for (let r = 0; r < t.length; r++)
    e.push({
      value: t[r],
      at: q(i, o, s[r]),
      easing: /* @__PURE__ */ no(n, r)
    });
}
function xd(e, t, n = 0) {
  const s = t + 1 + t * n;
  for (let i = 0; i < e.length; i++)
    e[i] = e[i] / s;
}
function Sd(e, t) {
  return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
const wd = "easeInOut", Ad = 20;
function bd(e, { defaultTransition: t = {}, ...n } = {}, s, i, o) {
  const r = t.duration || 0.3, a = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), u = {}, l = /* @__PURE__ */ new Map();
  let h = 0, f = 0, d = 0;
  const p = (y, T) => {
    let x = T;
    const w = (M) => typeof M == "number" ? T + M : yd(f, M, h, l);
    for (let M = 0; M < y.length; M++) {
      const C = y[M];
      if (typeof C == "string") {
        l.set(C, f);
        continue;
      } else if (!Array.isArray(C)) {
        const N = C.at === void 0 ? f : w(C.at);
        "sequence" in C ? (h = f = N, f = p(C.sequence, N), h = N, x = Math.max(x, f)) : l.set(C.name, N);
        continue;
      }
      let [v, S, R = {}] = C;
      R.at !== void 0 && (f = w(R.at));
      let O = 0;
      const j = (N, W, Q, ht = 0, ft = 0) => {
        const Z = Pd(N), { delay: dt = 0, times: L = ne(Z), type: b = t.type || "keyframes", repeat: A, repeatType: V, repeatDelay: D = 0, ...E } = W;
        let { ease: I = t.ease || "easeOut", duration: F } = W;
        Q.mixer || (Q.mixer = W.mixer);
        const G = typeof dt == "function" ? dt(ht, ft) : dt, U = Z.length, _ = Es(b) ? b : i == null ? void 0 : i[b || "keyframes"];
        if (U <= 2 && _) {
          let $ = 100;
          if (U === 2 && Cd(Z)) {
            const rt = Z[1] - Z[0];
            $ = Math.abs(rt);
          }
          const X = {
            ...t,
            ...E
          };
          F !== void 0 && (X.duration = /* @__PURE__ */ it(F));
          const mt = po(X, $, _);
          I = mt.ease, F = mt.duration;
        }
        F ?? (F = r);
        const J = f + G;
        L.length === 1 && L[0] === 0 && (L[1] = 1);
        const Y = L.length - Z.length;
        if (Y > 0 && To(L, Y), Z.length === 1 && Z.unshift(null), A && A < Ad) {
          const $ = F > 0 ? D / F : 0;
          F = gd(F, A, D);
          const X = [...Z], mt = [...L];
          I = Array.isArray(I) ? [...I] : [I];
          const rt = [...I], It = V === "reverse" || V === "mirror";
          let at = X, Re = rt;
          It && (at = [...X].reverse(), V === "reverse" && (Re = [...rt].reverse().map((Vt) => typeof Vt == "function" ? /* @__PURE__ */ ls(Vt) : Vt)));
          for (let Vt = 0; Vt < A; Vt++) {
            const Zs = It && Vt % 2 === 0, Js = Zs ? at : X, Ua = Zs ? Re : rt, Qs = (Vt + 1) * (1 + $);
            $ > 0 && (Z.push(Z[Z.length - 1]), L.push(Qs), I.push("linear")), Z.push(...Js);
            for (let ae = 0; ae < Js.length; ae++)
              L.push(mt[ae] + Qs), I.push(ae === 0 ? "linear" : /* @__PURE__ */ no(Ua, ae - 1));
          }
          xd(L, A, $);
        }
        const B = J + F;
        Td(Q, Z, I, L, J, B), O = Math.max(G + F, O), d = Math.max(B, d);
      };
      if (st(v)) {
        const N = Wr(v, c);
        j(S, R, _r("default", N));
      } else {
        const N = Ba(v, S, s, u), W = N.length;
        for (let Q = 0; Q < W; Q++) {
          S = S, R = R;
          const ht = N[Q], ft = Wr(ht, c);
          for (const Z in S)
            j(S[Z], Md(R, Z), _r(Z, ft), Q, W);
        }
      }
      h = f, f += O, x = Math.max(x, f);
    }
    return x;
  };
  p(e, 0), o && (o.duration = d, o.labels = l);
  const { type: g, ...m } = t;
  return c.forEach((y, T) => {
    for (const x in y) {
      const w = y[x];
      w.sort(Sd);
      const M = [], C = [], v = [];
      for (let R = 0; R < w.length; R++) {
        const { at: O, value: j, easing: N } = w[R];
        M.push(j), C.push(/* @__PURE__ */ kt(0, d, O)), v.push(N || "easeOut");
      }
      C[0] !== 0 && (C.unshift(0), M.unshift(M[0]), v.unshift(wd)), C[C.length - 1] !== 1 && (C.push(1), M.push(null)), a.has(T) || a.set(T, {
        keyframes: {},
        transition: {}
      });
      const S = a.get(T);
      S.keyframes[x] = M, S.transition[x] = {
        ...m,
        duration: d,
        ease: v,
        times: C,
        mixer: w.mixer || t.mixer,
        ...n
      };
    }
  }), a;
}
function Wr(e, t) {
  return !t.has(e) && t.set(e, {}), t.get(e);
}
function _r(e, t) {
  return t[e] || (t[e] = []), t[e];
}
function Pd(e) {
  return Array.isArray(e) ? e : [e];
}
function Md(e, t) {
  return e && e[t] ? {
    ...e,
    ...e[t]
  } : { ...e };
}
const Dd = (e) => typeof e == "number", Cd = (e) => e.every(Dd);
function Vd(e, t) {
  return st(e) || typeof e == "number" || typeof e == "string" && !qs(t);
}
function Na(e, t, n, s) {
  const i = [];
  if (Vd(e, t))
    i.push($s(e, qs(t) && t.default || t, n && (n.default || n)));
  else {
    if (e == null)
      return i;
    const o = Ba(e, t, s), r = o.length;
    for (let a = 0; a < r; a++) {
      const c = o[a], u = { ...n };
      "delay" in u && typeof u.delay == "function" && (u.delay = u.delay(a, r)), c instanceof Element ? i.push(...kl(c, t, u, ha.get(c))) : i.push(...zo(ll(c) ?? Ll, c, t, u));
    }
  }
  return i;
}
function Ed(e, t, n, s) {
  var c;
  const i = [], o = e.map((u) => {
    if (Array.isArray(u) && typeof u[0] == "function") {
      const l = u[0], h = Dt(0);
      return h.on("change", l), u.length === 1 ? [h, [0, 1]] : u.length === 2 ? [h, [0, 1], u[1]] : [h, u[1], u[2]];
    }
    return u;
  }), r = bd(o, t, n, { spring: bs }, s), a = (t == null ? void 0 : t.reduceMotion) ?? ((c = t == null ? void 0 : t.defaultTransition) == null ? void 0 : c.reduceMotion);
  return r.forEach(({ keyframes: u, transition: l }, h) => {
    i.push(...Na(h, u, {
      ...l,
      reduceMotion: a
    }));
  }), i;
}
let Kr = 0;
function Gt({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: s = 0 }, i, o, r) {
  const a = i + t, c = r === void 0;
  if (c) {
    const u = Math.max(0, o - s);
    r = a && u > 0 ? Math.min(e, Math.ceil(u / a - 1e-9) - 1) : 0, o = Math.min(u - r * a, i);
  }
  return n !== "loop" && r % 2 && (o = i - o), [r, c ? o : s + r * a + o];
}
function Rd(e, t) {
  const n = [...e], s = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
  return n[s] = { ...n[s], at: t }, n;
}
const $r = (e, t) => t === void 0 ? e : { name: e, at: t };
function Gr(e) {
  e.pause(), e.time = 0, e.stop();
}
class te {
  /**
   * `animations` are already running animations of `items`, as
   * animate() makes them. The timeline plays these until it's first
   * changed, so it costs nothing over the animations themselves until
   * then.
   */
  constructor(t = [], n = {}, s) {
    this.options = n, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = At.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
      var i;
      this.flush(), (i = this.group) == null || i.stop();
    }, this.isPaused = n.autoplay === !1, this.newFinished(), t.forEach((i) => this.add(i)), s ? (this.isDirty = !1, this.isWrapped = !0, this.group = new Vi(s), this.watch()) : (this.invalidate(), this.flush());
  }
  /**
   * Add a segment, label or timeline. `at` overrides any `at` already
   * on the segment. The item itself is the handle for `move()` and
   * `remove()`.
   */
  add(t, n) {
    return t instanceof te && t.adopt(this), this.push({ item: t, at: n });
  }
  /**
   * Fire a callback when the playhead crosses `at`, in either direction.
   * It receives the direction: 1 forwards, -1 backwards.
   */
  call(t, n) {
    return this.push({
      item: t,
      at: n,
      marker: { name: "_m" + Kr++, time: 0, callback: t }
    });
  }
  /**
   * Pause when the playhead reaches `at`.
   */
  addPause(t, n) {
    return this.push({
      item: n || {},
      at: t,
      marker: { name: "_m" + Kr++, time: 0, callback: n, pause: !0 }
    });
  }
  /**
   * Change where an item starts.
   */
  move(t, n) {
    return this.entries.forEach((s) => {
      s.item === t && (s.at = n);
    }), this.invalidate();
  }
  /**
   * Remove a segment, label, callback or timeline.
   */
  remove(t) {
    return t instanceof te && (t.parent = void 0), this.entries = this.entries.filter((n) => n.item !== t), this.invalidate();
  }
  clear() {
    return this.entries = [], this.invalidate();
  }
  /**
   * The time of a label in seconds, or `undefined` if there's no label
   * with this name.
   */
  getLabelTime(t) {
    return this.flush(), this.labels.get(t);
  }
  /**
   * Jump to a time in seconds or a label.
   */
  seek(t) {
    return this.time = this.resolve(t), this;
  }
  /**
   * Play forwards or backwards to a time or label, then pause there.
   */
  playTo(t) {
    const n = this.resolve(t), s = this.iterationDuration, i = this.time, [o] = Gt(this.options, s, i), r = Gt(this.options, s, n, o)[1], a = Math.abs(this.speed);
    return this.speed = r < i ? -a : a, this.stopAt = n, this.clock || this.invalidate(), this.play(), this;
  }
  reverse() {
    return this.speed = -this.speed, this.play(), this;
  }
  get progress() {
    return this.duration ? this.time / this.duration : 0;
  }
  set progress(t) {
    this.time = t * this.duration;
  }
  get time() {
    var t;
    return ((t = this.active()) == null ? void 0 : t.time) ?? 0;
  }
  set time(t) {
    this.flush(), this.prevTime = t, this.group && (this.group.time = t), this.repeatIndex = this.currentRepeat();
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    this.playbackSpeed = t, this.group && (this.group.speed = t);
  }
  get duration() {
    return this.flush(), this.isWrapped ? this.group.duration : this.totalDuration;
  }
  get iterationDuration() {
    return this.flush(), this.isWrapped ? this.group.iterationDuration : this.totalDuration;
  }
  get state() {
    var t;
    return ((t = this.active()) == null ? void 0 : t.state) ?? "idle";
  }
  get startTime() {
    var t;
    return ((t = this.active()) == null ? void 0 : t.startTime) ?? null;
  }
  play() {
    var t;
    this.flush(), this.isPaused = !1, (t = this.group) == null || t.play(), this.isDone && (this.newFinished(), this.watch());
  }
  pause() {
    var t;
    this.flush(), this.isPaused = !0, (t = this.group) == null || t.pause();
  }
  cancel() {
    var t;
    this.flush(), (t = this.group) == null || t.cancel();
  }
  complete() {
    var t;
    this.flush(), (t = this.group) == null || t.complete();
  }
  attachTimeline(t) {
    var n;
    return this.flush(), this.scrollTimeline = t, this.detachScroll = (n = this.group) == null ? void 0 : n.attachTimeline(t), () => {
      var s;
      this.scrollTimeline = void 0, (s = this.detachScroll) == null || s.call(this);
    };
  }
  then(t, n) {
    return this.finished.then(t, n);
  }
  /**
   * The current animations, if any are running. Skipped animations
   * (skipAnimations, reduced motion) can leave the group empty.
   */
  active() {
    var t;
    return this.flush(), (t = this.group) != null && t.animations.length ? this.group : void 0;
  }
  push(t) {
    return this.entries.push(t), this.invalidate();
  }
  /**
   * Schedule a rebuild. A nested timeline passes changes up, as it's
   * built as part of its parent.
   */
  invalidate() {
    return this.parent ? this.parent.invalidate() : this.isDirty || (this.isDirty = !0, queueMicrotask(() => this.flush())), this;
  }
  /**
   * Apply pending changes now, so reads straight after a change
   * reflect it.
   */
  flush() {
    this.isDirty && !this.parent && !this.isKilled && this.build();
  }
  adopt(t) {
    this.group && (Gr(this.group), this.group = void 0), this.isDirty = !1, this.parent = t;
  }
  build() {
    var O;
    const t = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
    this.isDirty = !1, this.isWrapped = !1;
    const n = this.group;
    let s = 0;
    n && (this.isRebuilding = !0, this.scrollTimeline ? ((O = this.detachScroll) == null || O.call(this), n.cancel()) : (s = n.animations.length ? n.time : 0, Gr(n)), this.isRebuilding = !1);
    const { defaultTransition: i, onComplete: o, onUpdate: r, onRepeat: a, onReverseComplete: c, autoplay: u, scope: l, ...h } = this.options, f = {};
    (l == null ? void 0 : l.reduceMotion) !== void 0 && (f.reduceMotion = l.reduceMotion), (l == null ? void 0 : l.skipAnimations) !== void 0 && (f.skipAnimations = l.skipAnimations), Object.assign(f, h);
    const d = /* @__PURE__ */ new Map(), p = {}, g = At.current;
    At.current = this.motionScope;
    let m;
    try {
      m = Ed(this.toSequence(d), { defaultTransition: i, ...f }, l, p);
    } finally {
      At.current = g;
    }
    const y = p.labels;
    let T = f.duration ?? p.duration;
    const x = p.duration ? T / p.duration : 1;
    if (y.forEach((j, N) => y.set(N, j * x)), this.markers = [], d.forEach((j, N) => {
      j.time = y.get(N), y.delete(N), T = Math.max(T, j.time), this.markers.push(j);
    }), this.markers.sort((j, N) => j.time - N.time), this.labels = y, this.totalDuration = T, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || r || a) {
      const j = this.clock = Dt(0);
      j.on("change", (N) => j === this.clock && this.onClock(N)), m.unshift(this.clockAnimation = $s(j, [0, T], {
        ...f,
        duration: T,
        ease: "linear"
      }));
    }
    const w = this.group = new Vi(m), { delay: M = 0, repeat: C = 0, repeatDelay: v = 0 } = this.options, [S, R] = Gt(this.options, t, s);
    s > M && (s = Gt(this.options, T, Math.min(R, T), S)[1]), this.isDone && s < M + (C + 1) * (T + v) - v && this.newFinished(), this.scrollTimeline ? this.detachScroll = w.attachTimeline(this.scrollTimeline) : (w.speed = this.playbackSpeed, this.isPaused && w.pause(), s && (w.time = s)), this.repeatIndex = this.currentRepeat(), this.prevTime = s || -1, this.watch();
  }
  toSequence(t) {
    return this.entries.map(({ item: n, at: s, marker: i }) => i ? (t.set(i.name, i), $r(i.name, s)) : n instanceof te ? { sequence: n.toSequence(t), at: s } : typeof n == "string" ? $r(n, s) : s === void 0 ? n : Array.isArray(n) ? Rd(n, s) : { ...n, at: s });
  }
  resolve(t) {
    return this.flush(), typeof t == "number" ? t : ja(t, this.labels) ?? this.time;
  }
  /**
   * The repeat the clock is in, from its time across all repeats.
   */
  currentRepeat() {
    var t;
    return Gt(this.options, this.totalDuration, ((t = this.clockAnimation) == null ? void 0 : t.time) ?? 0)[0];
  }
  onClock(t) {
    let n = this.prevTime;
    if (this.prevTime = t, this.isRebuilding)
      return;
    const { onUpdate: s, onRepeat: i, repeatType: o = "loop" } = this.options;
    s == null || s(t);
    const r = this.currentRepeat(), a = r > this.repeatIndex ? 1 : -1;
    for (; r !== this.repeatIndex; ) {
      const c = this.speed > 0 == (o === "loop" || !(this.repeatIndex % 2)), u = c ? this.totalDuration : 0;
      if (this.cross(n, u))
        return;
      this.repeatIndex += a, i == null || i(), n = o === "loop" ? c ? -1 : 1 / 0 : u;
    }
    this.cross(n, t);
  }
  /**
   * Fire markers between two playhead times. Returns `true` if it
   * paused.
   */
  cross(t, n) {
    var r;
    if (t === n)
      return;
    const s = n > t, i = (a) => s ? a > t && a <= n : a < t && a >= n, o = s ? this.markers : [...this.markers].reverse();
    for (const a of o)
      if (i(a.time) && ((r = a.callback) == null || r.call(a, s ? 1 : -1), a.pause))
        return this.pauseAt(a.time);
    if (this.stopAt !== void 0 && i(this.stopAt))
      return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
  }
  /**
   * Pause at a playhead position in the current repeat.
   */
  pauseAt(t) {
    return this.pause(), this.time = Gt(this.options, this.totalDuration, t, this.repeatIndex)[1], !0;
  }
  watch() {
    const t = this.group;
    t.finished.then(() => {
      if (t !== this.group || this.isDone)
        return;
      this.isDone = !0;
      const { onComplete: n, onReverseComplete: s } = this.options, i = this.speed < 0 && s || n, o = this.resolveFinished;
      i == null || i(), o();
    });
  }
  newFinished() {
    var s;
    this.isDone = !1, this.finished = new Promise((i) => {
      this.resolveFinished = i;
    });
    const { scope: t } = this.options, n = (s = this.motionScope) == null ? void 0 : s.add(() => {
      this.isKilled = !0, this.stop();
    });
    t == null || t.animations.push(this), this.finished.then(() => {
      n == null || n(), t && Ut(t.animations, this);
    });
  }
}
function kd(e) {
  return Array.isArray(e) && e.some((t) => Array.isArray(t) || (t == null ? void 0 : t.sequence));
}
function Ld(e = {}) {
  const { scope: t, reduceMotion: n, skipAnimations: s } = e;
  function i(o, r, a) {
    var h, f;
    const c = (h = At.current) == null ? void 0 : h.transition, u = {};
    n !== void 0 && (u.reduceMotion = n), s !== void 0 && (u.skipAnimations = s);
    let l;
    if (kd(o)) {
      const d = {
        ...u,
        ...r,
        scope: t
      };
      c && (d.defaultTransition = {
        ...c,
        ...d.defaultTransition
      }), d.reduceMotion = (r == null ? void 0 : r.reduceMotion) ?? ((f = d.defaultTransition) == null ? void 0 : f.reduceMotion) ?? n, l = new te(o, d);
    } else {
      const { onComplete: d, ...p } = a || {}, g = {
        ...u,
        ...c,
        ...p
      }, { onUpdate: m } = p, y = typeof o == "number" || typeof o == "string" && (typeof r == "string" || Array.isArray(r)) ? [
        m || (() => {
        }),
        Array.isArray(r) ? r : [o, r],
        { ...g, onUpdate: void 0 }
      ] : [o, r, g];
      l = new te([y], { ...u, onComplete: d, scope: t }, Na(o, r, g, t));
    }
    return l;
  }
  return i;
}
const Id = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ Ld(),
  {
    /**
     * Register an effect so `animate()` can animate the subjects it
     * claims, for instance `animate.addEffect(threeEffect)`. The most
     * recently added effect is tested first. DOM elements are always
     * animated directly.
     */
    addEffect: ul,
    removeEffect: $o
  }
), Fd = md, ge = 1e3, zt = (e) => "₦" + Math.round(e).toLocaleString("en-US");
function Od(e, t) {
  if (t <= 0) return [];
  const n = Math.floor(e / t), s = e - n * t;
  return Array.from({ length: t }, (i, o) => n + (o < s ? 1 : 0));
}
function _d(e, t) {
  const n = t.reduce((u, l) => u + (l.fixed ?? 0), 0), s = t.filter((u) => u.fixed == null), i = Od(e - n, s.length);
  let o = 0;
  const r = t.map((u) => u.fixed != null ? u.fixed : i[o++]), a = r.reduce((u, l) => u + l, 0), c = s.length > 0 && e - n < ge * s.length;
  return { amounts: r, sum: a, balanced: a === e && !c };
}
function Bd(e, t, n) {
  const s = t.filter((r) => r.id !== n), i = s.reduce((r, a) => r + (a.fixed ?? 0), 0), o = s.filter((r) => r.fixed == null).length;
  return e - i - ge * o;
}
function Kd(e, t, n, s) {
  const i = t.find((a) => a.id === n), o = t.length - 1;
  if (!Number.isFinite(s) || s < ge) return { ok: !1, error: `The minimum contribution is ${zt(ge)}.` };
  if (s > e) return { ok: !1, error: `That’s more than the ${zt(e)} goal total.` };
  const r = Bd(e, t, n);
  if (s > r) {
    const a = i && i.name.split(" ")[0] || "this member";
    return { ok: !1, max: r, error: `Setting ${a} to ${zt(s)} leaves the other ${o} members with less than ${zt(ge)} each. The most you can assign here is ${zt(r)}.` };
  }
  return { ok: !0, max: r };
}
const $d = (e, t) => t ? Math.round(e / t * 1e3) / 10 : 0, Gd = (e, t) => Math.round(t * e / 100);
function zd(e, t) {
  return e.map((n, s) => {
    const i = t[s] ?? 0;
    return { share: n, paid: i, refund: Math.max(0, i - n), owes: Math.max(0, n - i) };
  });
}
function jd(e) {
  return e.includes("rejected") ? "declined" : e.every((t) => t === "approved") ? "approved" : "pending";
}
function Hd(e, t, n) {
  return jd(e) !== "pending" || e[t] !== "waiting" ? e : e.map((s, i) => i === t ? n : s);
}
const Xd = (e) => e.map(() => "waiting"), Yd = (e) => e.filter((t) => t === "approved").length, qd = { type: "spring", duration: 0.32, bounce: 0.1 }, Zd = { type: "spring", duration: 0.32, bounce: 0 }, Jd = { type: "spring", duration: 0.42, bounce: 0.08 };
function Qd({ value: e, format: t = zt, className: n }) {
  const s = P.useRef(null), i = P.useRef(e), o = Oa();
  return P.useEffect(() => {
    const r = s.current;
    if (!r) return;
    if (o || i.current === e) {
      r.textContent = t(e), i.current = e;
      return;
    }
    const a = Id(i.current, e, { duration: 0.35, ease: "easeOut", onUpdate: (c) => r.textContent = t(c) });
    return i.current = e, () => a.stop();
  }, [e, o]), /* @__PURE__ */ K.jsx("span", { ref: s, className: n, children: t(e) });
}
const zr = 402, Hr = 874;
function tp({ children: e, label: t, touch: n }) {
  const s = P.useRef(null), [i, o] = P.useState(0.8);
  return P.useLayoutEffect(() => {
    const r = s.current;
    if (!r) return;
    const a = () => o(r.clientWidth / zr);
    a();
    const c = new ResizeObserver(a);
    return c.observe(r), () => c.disconnect();
  }, []), /* @__PURE__ */ K.jsxs("div", { className: "kph", role: "group", "aria-label": t, children: [
    /* @__PURE__ */ K.jsx("i", { className: "kph__btn kph__btn--a" }),
    /* @__PURE__ */ K.jsx("i", { className: "kph__btn kph__btn--b" }),
    /* @__PURE__ */ K.jsx("i", { className: "kph__btn kph__btn--c" }),
    /* @__PURE__ */ K.jsx("i", { className: "kph__btn kph__btn--p" }),
    /* @__PURE__ */ K.jsx("div", { className: "kph__frame", children: /* @__PURE__ */ K.jsxs("div", { className: "kph__screen", ref: s, style: { height: Hr * i }, children: [
      /* @__PURE__ */ K.jsxs("div", { className: "ks", style: { transform: `scale(${i})`, width: zr, height: Hr }, children: [
        e,
        /* @__PURE__ */ K.jsx("span", { className: "ks-island", "aria-hidden": "true" }),
        n && /* @__PURE__ */ K.jsx(Nd, { ...n })
      ] }),
      /* @__PURE__ */ K.jsx("span", { className: "kph__glass", "aria-hidden": "true" })
    ] }) })
  ] });
}
function Nd({ x: e, y: t, down: n, show: s }) {
  return /* @__PURE__ */ K.jsx("span", { className: "ks-touch", "aria-hidden": "true", style: { transform: `translate(${e - 22}px, ${t - 22}px) scale(${n ? 0.78 : 1})`, opacity: s ? 1 : 0 } });
}
function ep({ tone: e = "plum", hint: t, children: n, auto: s, caption: i }) {
  return /* @__PURE__ */ K.jsxs("div", { className: "kst", children: [
    /* @__PURE__ */ K.jsx("div", { className: "kst__hint", "aria-live": "polite", children: /* @__PURE__ */ K.jsx(wf, { mode: "wait", initial: !1, children: t && !(s && s.tookOver) && /* @__PURE__ */ K.jsxs(Fd.span, { className: "kst__chip", initial: { opacity: 0, y: 8, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.22 }, children: [
      /* @__PURE__ */ K.jsx("i", { className: "kst__dot", "aria-hidden": "true" }),
      t
    ] }, t) }) }),
    /* @__PURE__ */ K.jsx("div", { className: "kst__phone", children: n }),
    (s || i) && /* @__PURE__ */ K.jsxs("div", { className: "kst__bar", children: [
      /* @__PURE__ */ K.jsx("span", { className: "kst__cap", children: s && s.tookOver ? "You’re in control" : i }),
      s && /* @__PURE__ */ K.jsxs("span", { className: "kst__ctl", children: [
        /* @__PURE__ */ K.jsx("button", { type: "button", onClick: s.toggle, "aria-label": s.playing ? "Pause the demo" : "Play the demo", children: s.playing ? /* @__PURE__ */ K.jsx("svg", { viewBox: "0 0 20 20", width: "16", height: "16", "aria-hidden": "true", children: /* @__PURE__ */ K.jsx("path", { fill: "currentColor", d: "M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" }) }) : /* @__PURE__ */ K.jsx("svg", { viewBox: "0 0 20 20", width: "16", height: "16", "aria-hidden": "true", children: /* @__PURE__ */ K.jsx("path", { fill: "currentColor", d: "M6 3.5v13l11-6.5z" }) }) }),
        /* @__PURE__ */ K.jsx("button", { type: "button", onClick: s.replay, "aria-label": "Replay the demo", children: /* @__PURE__ */ K.jsx("svg", { viewBox: "0 0 20 20", width: "16", height: "16", "aria-hidden": "true", children: /* @__PURE__ */ K.jsx("path", { fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round", d: "M4 10a6 6 0 1 0 2-4.5M4 3.5v3h3" }) }) })
      ] })
    ] })
  ] });
}
function np(e, t) {
  const n = Oa(), [s, i] = P.useState(!1), [o, r] = P.useState(!1), a = P.useRef(0), c = P.useRef(!1), u = P.useRef(!0), l = P.useRef(e);
  l.current = e;
  const h = P.useCallback(() => {
    a.current++, i(!1);
  }, []), f = P.useCallback(() => {
    const p = ++a.current;
    i(!0), r(!1);
    const g = (m) => new Promise((y, T) => setTimeout(() => a.current === p ? y() : T("stop"), m));
    (async () => {
      try {
        for (; a.current === p; )
          await l.current({ wait: g, alive: () => a.current === p }), await g(1800);
      } catch (m) {
        m !== "stop" && console.error("kova demo script", m);
      }
    })();
  }, []);
  P.useEffect(() => {
    const p = t.current;
    if (!p || n) return;
    const g = new IntersectionObserver(([m]) => {
      c.current = m.isIntersecting, m.isIntersecting && u.current ? (u.current = !1, f()) : m.isIntersecting || h();
    }, { threshold: 0.45 });
    return g.observe(p), () => {
      g.disconnect(), a.current++;
    };
  }, [n, f, h]);
  const d = P.useCallback(() => {
    a.current && s && h(), r(!0), u.current = !1;
  }, [s, h]);
  return {
    playing: s,
    tookOver: o,
    takeOver: d,
    supported: !n,
    toggle: () => s ? h() : f(),
    replay: () => {
      h(), setTimeout(f, 30);
    }
  };
}
function sp({ onClick: e, label: t = "Reset demo" }) {
  return /* @__PURE__ */ K.jsx("button", { type: "button", className: "kd__btn kd__btn--ghost", onClick: e, children: t });
}
function ip(e, t) {
  const n = e == null ? void 0 : e.querySelector(t), s = e == null ? void 0 : e.querySelector(".ks");
  if (!n || !s) return null;
  const i = n.getBoundingClientRect(), o = s.getBoundingClientRect(), r = o.width / 402;
  return { x: (i.left + i.width / 2 - o.left) / r, y: (i.top + i.height / 2 - o.top) / r };
}
export {
  wf as A,
  rs as L,
  ge as M,
  Qd as N,
  tp as P,
  sp as R,
  Zd as S,
  _d as a,
  ye as b,
  qd as c,
  Gd as d,
  np as e,
  z as f,
  ep as g,
  zt as h,
  ip as i,
  jd as j,
  Yd as k,
  Hd as l,
  Fd as m,
  Od as n,
  Jd as o,
  $d as p,
  Xd as r,
  zd as s,
  Oa as u,
  Kd as v
};
