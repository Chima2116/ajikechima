import { r as o, j as e } from "./main-XDZl4Uji.js";
import { e as b, g as C, P, R as _, h as f, i as N } from "./ui-gwIoUBjj.js";
import { P as S } from "./screens-dZ4i7Gj5.js";
const A = { remaining: 25e5, pills: [5e3, 1e4, 25e3, 5e4, 1e5] }, O = { remaining: 5e4, pills: [1e4, 25e3, 5e4] };
function D() {
  const c = o.useRef(null), [s, h] = o.useState("pay"), [p, t] = o.useState(0), [g, i] = o.useState(""), [x, r] = o.useState({ x: 200, y: 600, down: !1, show: !1 }), u = s === "pay" ? A : O, k = p > 0 && p <= u.remaining, j = o.useCallback(async (a) => {
    const l = async (d, m) => {
      const y = N(c.current, d);
      y && r({ ...y, down: !1, show: !0 }), await a.wait(800), r((w) => ({ ...w, down: !0 })), await a.wait(150), r((w) => ({ ...w, down: !1 })), m && m(), await a.wait(550);
    };
    h("pay"), t(0), i("Most payments are a tap, not typing"), r({ x: 330, y: 700, down: !1, show: !1 }), await a.wait(1600), await l('[data-pill="25000"]', () => t(25e3)), i("The amount fills in, and Continue wakes up"), await a.wait(1700), await l('[data-pill="100000"]', () => t(1e5)), await a.wait(1300), i("Or type your own amount"), r((d) => ({ ...d, show: !1 }));
    for (const d of [1, 12, 125, 1250, 12500, 125e3, 125e4])
      t(d), await a.wait(190);
    await a.wait(2400), h("ask"), t(0), i("Can’t pay right now? Ask someone to cover part of it"), await a.wait(2e3), await l('[data-pill="25000"]', () => t(25e3)), await a.wait(2600);
  }, []), n = b(j, c), v = (a) => {
    n.takeOver(), h(a), t(0), i("");
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "kd", children: [
    /* @__PURE__ */ e.jsx(C, { hint: g || (n.supported ? "" : "Tap an amount"), auto: n.supported ? n : null, caption: "Contributing in fewer steps", children: /* @__PURE__ */ e.jsx("div", { ref: c, onPointerDownCapture: n.takeOver, children: /* @__PURE__ */ e.jsx(P, { label: "Kova: make a payment towards a goal", touch: x, children: /* @__PURE__ */ e.jsx(
      S,
      {
        mode: s,
        amount: p,
        remaining: u.remaining,
        pills: u.pills,
        ready: k,
        onPill: (a) => {
          n.takeOver(), t(a);
        },
        onType: (a) => {
          n.takeOver(), t(a);
        },
        onContinue: () => {
        }
      }
    ) }) }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "kd__side", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "Pay it, or ask for help" }),
      /* @__PURE__ */ e.jsx("p", { children: "Your remaining contribution sits above the field, with the amounts people pay most underneath. Pick one and Continue turns on. Typing still works." }),
      /* @__PURE__ */ e.jsxs("div", { className: "kd__row", role: "radiogroup", "aria-label": "What do you want to do?", children: [
        [["pay", "Pay my share"], ["ask", "Ask someone to pay for me"]].map(([a, l]) => /* @__PURE__ */ e.jsx("button", { type: "button", role: "radio", "aria-checked": s === a, className: "kd__btn", onClick: () => v(a), children: l }, a)),
        /* @__PURE__ */ e.jsx(_, { onClick: () => {
          n.takeOver(), t(0);
        } })
      ] }),
      /* @__PURE__ */ e.jsxs("dl", { className: "kd__stat", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("dt", { children: "Remaining to pay" }),
          /* @__PURE__ */ e.jsx("dd", { children: f(u.remaining) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("dt", { children: s === "pay" ? "You’re paying" : "You’re asking for" }),
          /* @__PURE__ */ e.jsx("dd", { children: f(p) })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("p", { className: "kd__note", children: [
        s === "pay" ? "You can pay all or part of what you still owe." : "You can request all or part of your remaining obligation. The payment counts toward your share, and the other person’s own obligation stays unchanged.",
        " Demo only. Nothing is charged."
      ] })
    ] })
  ] });
}
export {
  D as default
};
