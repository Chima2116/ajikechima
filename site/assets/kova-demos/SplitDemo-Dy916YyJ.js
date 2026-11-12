import { r as o, j as s } from "./main-XDZl4Uji.js";
import { a as R, s as z, d as J, v as Q, e as V, g as W, P as X, p as Y, R as Z, N as E, h as A, i as ee, M as te } from "./ui-gwIoUBjj.js";
import { P as w } from "./data-BKrJlfOE.js";
import { M as se, S as ae, E as ne } from "./screens-dZ4i7Gj5.js";
const M = () => ({ total: 3e5, members: w.slice(0, 3).map((h, t) => ({ ...h, id: t, fixed: null, paid: [1e5, 1e5, 0][t] })), next: 3 });
function de() {
  const h = o.useRef(null), [t, i] = o.useState(M), [f, C] = o.useState("split"), [p, d] = o.useState(null), [y, k] = o.useState("amount"), [x, v] = o.useState(""), [P, m] = o.useState(""), [D, g] = o.useState(""), [F, b] = o.useState({ x: 200, y: 600, down: !1, show: !1 }), { amounts: S, balanced: H } = o.useMemo(() => R(t.total, t.members), [t]), _ = z(S, t.members.map((e) => e.paid)), I = _.reduce((e, n) => e + n.refund, 0), L = t.members.some((e) => e.fixed != null), N = o.useCallback((e = t, n = f) => {
    const a = e.members.length;
    if (a >= w.length) return e;
    const r = w[e.next % w.length], j = n === "increase" ? e.total + Math.round(e.total / a) : e.total;
    return { ...e, total: j, members: [...e.members, { ...r, id: e.next, fixed: null, paid: 0 }], next: e.next + 1 };
  }, [t, f]), $ = (e) => {
    const n = t.members.findIndex((a) => a.id === e);
    k("amount"), v(String(S[n])), d(e);
  }, c = t.members.find((e) => e.id === p), u = y === "amount" ? Math.round(Number(x || 0)) : J(Number(x || 0), t.total), O = c ? Q(t.total, t.members, p, u) : { ok: !1, error: "" }, q = o.useMemo(() => {
    if (!c) return [];
    const e = t.members.map((a) => a.id === p ? { ...a, fixed: O.ok ? u : a.fixed } : a), n = R(t.total, e).amounts;
    return e.map((a, r) => ({ x: a, a: n[r] }));
  }, [p, x, y, t]), B = () => {
    i({ ...t, members: t.members.map((e) => e.id === p ? { ...e, fixed: u } : e) }), d(null), g(`${c.name} set to ${A(u)}.`);
  }, G = (e) => {
    i({ ...t, members: t.members.map((n) => n.id === e ? { ...n, fixed: null } : n) }), d(null);
  }, K = o.useCallback(async (e) => {
    const n = async (a, r) => {
      const j = ee(h.current, a);
      j && b({ ...j, down: !1, show: !0 }), await e.wait(750), b((T) => ({ ...T, down: !0 })), await e.wait(150), b((T) => ({ ...T, down: !1 })), r && r(), await e.wait(500);
    };
    i(M()), d(null), m("Tap a member to edit their share"), b({ x: 330, y: 700, down: !1, show: !1 }), await e.wait(1300), await n('[data-m="1"]', () => {
      k("amount"), v("100000"), d(1);
    }), m("Set Cynthia’s share, by amount or percentage"), await e.wait(900);
    for (const a of ["1", "15", "150", "1500", "15000", "150000"])
      v(a), await e.wait(170);
    m("The others recalculate, live"), await e.wait(1800), await n(".ks-sheet .ks-btn--primary", () => {
      i((a) => ({ ...a, members: a.members.map((r) => r.id === 1 ? { ...r, fixed: 15e4 } : r) })), d(null);
    }), b((a) => ({ ...a, show: !1 })), m("Her share is now fixed. Anyone you add recalculates around it"), await e.wait(2200), i((a) => N(a, "split")), m("A new member joins: shares shrink, and anyone over-funded is owed a refund"), await e.wait(3600);
  }, [N]), l = V(K, h), U = () => {
    l.takeOver(), i(M()), C("split"), d(null), m(""), g("Demo reset.");
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "kd", children: [
    /* @__PURE__ */ s.jsx(W, { tone: "plum", hint: P || (l.supported ? "" : "Tap a member to edit"), auto: l.supported ? l : null, caption: "Bill splitting", children: /* @__PURE__ */ s.jsx("div", { ref: h, onPointerDownCapture: l.takeOver, children: /* @__PURE__ */ s.jsxs(X, { label: "Kova: set contributions for a goal", touch: F, children: [
      /* @__PURE__ */ s.jsx(se, { members: t.members, amounts: S, total: t.total, paid: t.members.map((e) => e.paid), refunds: _.map((e) => e.refund), owes: _.map((e) => e.owes), onEdit: $, ready: H }),
      /* @__PURE__ */ s.jsx(ae, { children: c && /* @__PURE__ */ s.jsx(ne, { member: c, total: t.total, unit: y, setUnit: k, raw: x, setRaw: v, amount: u, pct: Y(u, t.total), v: O, preview: q, onSave: B, onCancel: () => d(null), onAuto: () => G(c.id) }, "edit") })
    ] }) }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "kd__side", children: [
      /* @__PURE__ */ s.jsx("h4", { children: "Try the split" }),
      /* @__PURE__ */ s.jsx("p", { children: "Tap a member to set their share by amount or percentage. Everyone you haven’t set by hand recalculates equally. Two members have already paid ₦100,000, so adding people shows who is refunded and who still owes." }),
      /* @__PURE__ */ s.jsx("div", { className: "kd__row", role: "radiogroup", "aria-label": "How new members are added", children: [["split", "Split from the existing total"], ["increase", "Increase the goal amount"]].map(([e, n]) => /* @__PURE__ */ s.jsx("button", { type: "button", role: "radio", "aria-checked": f === e, className: "kd__btn", onClick: () => {
        l.takeOver(), C(e);
      }, children: n }, e)) }),
      /* @__PURE__ */ s.jsxs("div", { className: "kd__row", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "kd__btn", onClick: () => {
          l.takeOver(), i((e) => N(e)), g("Member added.");
        }, disabled: t.members.length >= w.length, children: "Add a member" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "kd__btn", onClick: () => {
          l.takeOver(), i((e) => e.members.length > 2 ? { ...e, members: e.members.slice(0, -1) } : e);
        }, disabled: t.members.length <= 2, children: "Remove the last" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "kd__btn", onClick: () => {
          l.takeOver(), i((e) => ({ ...e, members: e.members.map((n) => ({ ...n, fixed: null })) }));
        }, disabled: !L, children: "Reset all splits" }),
        /* @__PURE__ */ s.jsx(Z, { onClick: U })
      ] }),
      /* @__PURE__ */ s.jsxs("dl", { className: "kd__stat", children: [
        /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("dt", { children: "Goal total" }),
          /* @__PURE__ */ s.jsx("dd", { children: /* @__PURE__ */ s.jsx(E, { value: t.total }) })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("dt", { children: "Members" }),
          /* @__PURE__ */ s.jsx("dd", { children: t.members.length })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("dt", { children: "Refunds due" }),
          /* @__PURE__ */ s.jsx("dd", { children: /* @__PURE__ */ s.jsx(E, { value: I }) })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("p", { className: "kd__note", children: [
        f === "split" ? "The goal total stays the same, so every share shrinks. Anyone who has paid more than their new share is refunded the difference." : "The goal grows by one average share per new member, so existing shares don’t change and nobody is refunded.",
        " The minimum for any member is ",
        A(te),
        "."
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "kd__live", "aria-live": "polite", children: D })
    ] })
  ] });
}
export {
  de as default
};
