import { j as e } from "./main-XDZl4Uji.js";
import { u as r, m as t, P as i, a as d } from "./ui-gwIoUBjj.js";
import { P as l } from "./data-BKrJlfOE.js";
import { M as c, H as u, N as m, S as p, B as h } from "./screens-dZ4i7Gj5.js";
const s = l.slice(0, 3).map((a, o) => ({ ...a, id: o, fixed: null })), f = d(3e5, s).amounts, x = [
  { key: "a", kova: !0, icon: "wallet", who: "@kova", action: "Your approval is required", detail: "The group is waiting for your approval.", progress: { text: "3/5 received.", pct: 60 } },
  { key: "r", who: "You", action: "Refund Initated", detail: "NGN 833,333 credited to kova wallet", icon: "refund" },
  { key: "b", who: "You", action: "Contribution amounts updated", detail: "Equal Split", icon: "list" }
], v = [{ id: "update", title: "Contribution Updated", text: "The Group Holiday target was updated. You’ve exceeded it, so your contribution is complete. Your refund goes to your kova wallet once the payout is completed.", time: "now" }];
function b() {
  const a = r(), o = (n) => a ? {} : { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.1 + n * 0.12, ease: [0.2, 0.7, 0.2, 1] } };
  return /* @__PURE__ */ e.jsxs("div", { className: "kh kst", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "kh__row", children: [
      /* @__PURE__ */ e.jsx(t.div, { className: "kh__ph", ...o(1), children: /* @__PURE__ */ e.jsx(i, { label: "Kova: invite members to a goal", children: /* @__PURE__ */ e.jsx(c, { members: s, amounts: f, total: 3e5, paid: [0, 0, 0], refunds: [0, 0, 0], owes: [0, 0, 0], onEdit: () => {
      }, ready: !1 }) }) }),
      /* @__PURE__ */ e.jsx(t.div, { className: "kh__ph", ...o(0), children: /* @__PURE__ */ e.jsx(i, { label: "Kova: group home with a payout waiting for approval", children: /* @__PURE__ */ e.jsx(u, { items: x, contribution: 1669167, owed: 833333 }) }) }),
      /* @__PURE__ */ e.jsx(t.div, { className: "kh__ph", ...o(2), children: /* @__PURE__ */ e.jsxs(i, { label: "Kova: notification detail", children: [
        /* @__PURE__ */ e.jsx(m, { items: v, onOpen: () => {
        } }),
        /* @__PURE__ */ e.jsx(p, { children: /* @__PURE__ */ e.jsx(h, { before: 1666667, after: 1e6, paid: 1666667, refund: 666667, owes: 0, completed: !1, onDone: () => {
        } }, "h") })
      ] }) })
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: "kh__cap", children: "The Kova app, drawn at full size from my Figma frames" })
  ] });
}
export {
  b as default
};
