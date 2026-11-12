import { r, j as e } from "./main-XDZl4Uji.js";
import { b as C, f as R, L as b, u as E, m as x, S as G, c as S, A } from "./ui-gwIoUBjj.js";
const L = (s) => !s.isLayoutDirty && s.willUpdate(!1);
function N() {
  const s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new WeakMap(), o = () => s.forEach(L);
  return {
    add: (t) => {
      s.add(t), a.set(t, t.addEventListener("willUpdate", o));
    },
    remove: (t) => {
      s.delete(t);
      const l = a.get(t);
      l && (l(), a.delete(t)), o();
    },
    dirty: o
  };
}
const I = /* @__PURE__ */ r.createContext(null);
function F() {
  const s = r.useRef(!1);
  return C(() => (s.current = !0, () => {
    s.current = !1;
  }), []), s;
}
function M() {
  const s = F(), [a, o] = r.useState(0), t = r.useCallback(() => {
    s.current && o(a + 1);
  }, [a]);
  return [r.useCallback(() => R.postRender(t), [t]), a];
}
const _ = (s) => s === !0, T = (s) => _(s === !0) || s === "id", P = ({ children: s, id: a, inherit: o = !0 }) => {
  const t = r.useContext(b), l = r.useContext(I), [m, f] = M(), i = r.useRef(null), p = t.id || l;
  i.current === null && (T(o) && p && (a = a ? p + "-" + a : p), i.current = {
    id: a,
    group: _(o) && t.group || N()
  });
  const h = r.useMemo(() => ({ ...i.current, forceRender: m }), [f]);
  return e.jsx(b.Provider, { value: h, children: s });
}, w = [
  {
    id: "split",
    n: "1",
    t: "Splitting a bill your way",
    bad: "Real groups aren’t even, so the maths ends up in a chat.",
    did: "Custom shares by amount or percentage, with a live preview.",
    href: "#split-title",
    more: "A share set by hand stays fixed while everyone else recalculates around it, and nobody can be left under ₦1,000. Adding a member to a goal that already has money in it either shrinks everyone’s share or grows the goal, and the sheet shows who is refunded before anything is applied."
  },
  {
    id: "approve",
    n: "2",
    t: "A group decides before money moves",
    bad: "A payout can’t be undone, and shouldn’t hang on one person.",
    did: "Every deciding contributor approves. One rejection stops it.",
    href: "#approvals-title",
    more: "Everyone sees the same progress, “3/5 received”, and the approval sheet shows exactly where the money is going. A stopped payout is never shown as processed."
  },
  {
    id: "change",
    n: "3",
    t: "When the numbers change",
    bad: "Someone may have paid more than their new share.",
    did: "A side-by-side breakdown, the refund, and when it lands.",
    href: "#changes-title",
    more: "The refund is credited to the wallet once the payout has been completed, and the screen says so, because a refund people expect now and receive later costs trust."
  },
  {
    id: "notify",
    n: "4",
    t: "Notifications that explain themselves",
    bad: "A vague message sends people into the app to investigate.",
    did: "What happened, what to do, and the numbers one tap away.",
    href: "#notifications-title",
    more: "The list gives the headline. A tap opens the breakdown for a changed contribution, or a receipt for a wallet transaction, including a failed withdrawal."
  },
  {
    id: "people",
    n: "5",
    t: "Getting people to contribute",
    bad: "People forget, stall on amounts, or can’t pay yet.",
    did: "Quick amounts, ask a friend to pay, nudges, invite and earn.",
    href: "#people-title",
    more: "Most payments are a tap on a common amount. A member who can’t pay can ask someone else to cover part of it. Admins can nudge, and every member can switch nudge reminders off."
  }
];
function W({ id: s }) {
  const a = {
    split: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "kf-r", children: [
        /* @__PURE__ */ e.jsx("span", { className: "kf-av", children: "Y" }),
        /* @__PURE__ */ e.jsx("b", { children: "You" }),
        /* @__PURE__ */ e.jsx("span", { className: "kf-chip kf-chip--m", children: "Manual Split" }),
        /* @__PURE__ */ e.jsx("em", { children: "₦150,000" })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "kf-r", children: [
        /* @__PURE__ */ e.jsx("span", { className: "kf-av kf-av--b", children: "S" }),
        /* @__PURE__ */ e.jsx("b", { children: "Samuel" }),
        /* @__PURE__ */ e.jsx("span", { className: "kf-chip", children: "Kova Split" }),
        /* @__PURE__ */ e.jsx("em", { children: "₦75,000" })
      ] })
    ] }),
    approve: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "kf-r kf-r--t", children: [
        /* @__PURE__ */ e.jsx("span", { children: "Approval Progress" }),
        /* @__PURE__ */ e.jsx("b", { children: "3/5 received." })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "kf-bar", children: /* @__PURE__ */ e.jsx("i", { style: { width: "60%" } }) }),
      /* @__PURE__ */ e.jsx("div", { className: "kf-dots", children: [1, 1, 1, 0, 0].map((o, t) => /* @__PURE__ */ e.jsx("i", { className: o ? "on" : "" }, t)) })
    ] }),
    change: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "kf-r kf-r--t", children: [
        /* @__PURE__ */ e.jsx("span", { children: "Previous Target" }),
        /* @__PURE__ */ e.jsx("b", { children: "NGN 1,666,667" })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "kf-r kf-r--t", children: [
        /* @__PURE__ */ e.jsx("span", { children: "New Target" }),
        /* @__PURE__ */ e.jsx("b", { children: "NGN 1,000,000" })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "kf-r", children: /* @__PURE__ */ e.jsx("span", { className: "kf-chip kf-chip--ok", children: "Refund NGN 666,667" }) })
    ] }),
    notify: /* @__PURE__ */ e.jsxs("div", { className: "kf-n", children: [
      /* @__PURE__ */ e.jsx("i", { "aria-hidden": "true" }),
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsx("b", { children: "Contribution Updated" }),
        /* @__PURE__ */ e.jsx("span", { children: "You’ve exceeded the new target, so your contribution is complete." })
      ] })
    ] }),
    people: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "kf-r kf-r--t", children: [
        /* @__PURE__ */ e.jsx("span", { children: "Your remaining contribution:" }),
        /* @__PURE__ */ e.jsx("b", { children: "NGN 2,500,000" })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "kf-pills", children: [
        /* @__PURE__ */ e.jsx("span", { children: "NGN 5,000" }),
        /* @__PURE__ */ e.jsx("span", { children: "NGN 25,000" }),
        /* @__PURE__ */ e.jsx("span", { className: "on", children: "NGN 100,000" })
      ] })
    ] })
  }[s];
  return /* @__PURE__ */ e.jsx("span", { className: "kf", "aria-hidden": "true", children: a });
}
function O() {
  const [s, a] = r.useState(null), [o, t] = r.useState(!1), l = E(), m = r.useRef(null), f = r.useRef(null), i = w.find((n) => n.id === s), p = (n, d) => {
    m.current = d, t(!1), a(n);
  }, h = () => {
    t(!0), a(null), setTimeout(() => {
      var n, d;
      return (d = (n = m.current) == null ? void 0 : n.focus) == null ? void 0 : d.call(n);
    }, 0);
  };
  r.useEffect(() => {
    var d, v, k;
    if (!s) return;
    (v = (d = window.siteLenis) == null ? void 0 : d.stop) == null || v.call(d), (k = f.current) == null || k.focus();
    const n = (c) => {
      if (c.key === "Escape" && h(), c.key === "Tab") {
        const u = document.querySelectorAll(".kc__dialog button, .kc__dialog a");
        if (!u.length) return;
        const g = u[0], y = u[u.length - 1];
        c.shiftKey && document.activeElement === g ? (c.preventDefault(), y.focus()) : !c.shiftKey && document.activeElement === y && (c.preventDefault(), g.focus());
      }
    };
    return document.addEventListener("keydown", n), () => {
      var c, u;
      document.removeEventListener("keydown", n), (u = (c = window.siteLenis) == null ? void 0 : c.start) == null || u.call(c);
    };
  }, [s]);
  const j = l ? { duration: 0.15 } : o ? G : S;
  return /* @__PURE__ */ e.jsxs(P, { id: "kova-challenges", children: [
    /* @__PURE__ */ e.jsx("div", { className: "kc", role: "list", "aria-label": "The five problems", children: w.map((n) => /* @__PURE__ */ e.jsx("div", { className: "kc__slot", role: "listitem", children: s !== n.id && /* @__PURE__ */ e.jsxs(x.button, { layoutId: "c-" + n.id, transition: j, className: "kc__card", style: { borderRadius: 0 }, onClick: (d) => p(n.id, d.currentTarget), "aria-haspopup": "dialog", children: [
      /* @__PURE__ */ e.jsx("span", { className: "kc__n", "aria-hidden": "true", children: "0" + n.n }),
      /* @__PURE__ */ e.jsxs("span", { className: "kc__main", children: [
        /* @__PURE__ */ e.jsx("span", { className: "kc__t", children: n.t }),
        /* @__PURE__ */ e.jsx("span", { className: "kc__s", children: n.bad })
      ] }),
      /* @__PURE__ */ e.jsxs("span", { className: "kc__vis", children: [
        /* @__PURE__ */ e.jsx(W, { id: n.id }),
        /* @__PURE__ */ e.jsx("span", { className: "kc__cap", children: n.did })
      ] }),
      /* @__PURE__ */ e.jsx("svg", { className: "kc__arr", viewBox: "0 0 20 20", width: "18", height: "18", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M5 10h10M11 6l4 4-4 4", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) })
    ] }) }, n.id)) }),
    /* @__PURE__ */ e.jsx(A, { onExitComplete: () => t(!1), children: i && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(x.div, { className: "kc__scrim", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.32 }, onClick: h }),
      /* @__PURE__ */ e.jsx("div", { className: "kc__wrap", onClick: (n) => n.target === n.currentTarget && h(), children: /* @__PURE__ */ e.jsx(x.div, { layoutId: "c-" + i.id, transition: j, className: "kc__dialog", style: { borderRadius: 18 }, role: "dialog", "aria-modal": "true", "aria-label": i.t, children: /* @__PURE__ */ e.jsxs(x.div, { initial: { opacity: 0, filter: l ? "none" : "blur(16px)" }, animate: { opacity: 1, filter: "blur(0px)" }, transition: { duration: 0.12, delay: l ? 0 : 0.1 }, children: [
        /* @__PURE__ */ e.jsx("button", { ref: f, className: "kc__close", onClick: h, "aria-label": "Close", children: "×" }),
        /* @__PURE__ */ e.jsxs("p", { style: { margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.8125rem" }, children: [
          i.n,
          " of 5"
        ] }),
        /* @__PURE__ */ e.jsx("h3", { children: i.t }),
        /* @__PURE__ */ e.jsxs("dl", { children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("dt", { children: "What goes wrong" }),
            /* @__PURE__ */ e.jsx("dd", { children: i.bad })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("dt", { children: "What I designed" }),
            /* @__PURE__ */ e.jsx("dd", { children: i.did })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("dt", { children: "How it works" }),
            /* @__PURE__ */ e.jsx("dd", { children: i.more })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("a", { className: "kc__go", href: i.href, onClick: h, children: "Read this story" })
      ] }) }) })
    ] }) })
  ] });
}
export {
  O as default
};
