import { r as i, j as e } from "./main-XDZl4Uji.js";
import { e as _, g as O, P as W, R as A, i as J } from "./ui-gwIoUBjj.js";
import { N as K, W as M, S as B, B as E, d as P } from "./screens-dZ4i7Gj5.js";
const R = [
  { id: "update", title: "Contribution Updated", text: "The Group Holiday target was updated. You’ve exceeded it, so your contribution is complete. Your refund goes to your kova wallet once the payout is completed.", time: "now" },
  { id: "approval", title: "Your approval is required", text: "A payout for Contributing for our trip to Barbados is waiting for you.", time: "2h" },
  { id: "group", title: "Group deleted", text: "Weekend Fund was deleted by its admin. Members can no longer access it.", time: "1d" }
], k = [
  { id: "t2", month: "July 2025", title: "Withdrawal Successful", label: "Withdrawal", stamp: "22/07/25, 7:33 AM", amount: 15e5, sign: "-", status: "Successful", date: "25 September, 2025", time: "14:09", ref: "KV92019485", account: "GTBank ***5611" },
  { id: "t3", month: "July 2025", title: "Withdrawal Failed", label: "Withdrawal", stamp: "22/07/25, 7:33 AM", amount: 15e5, sign: "-", status: "Failed", date: "25 September, 2025", time: "14:09", ref: "KV92019485", account: "GTBank ***5611" },
  { id: "t1", month: "July 2025", title: "@femi contributed", label: "@femi Contributed", stamp: "22/07/26, 3:45 PM", amount: 5e4, sign: "+", status: "Successful", date: "25 September, 2025", time: "14:09", ref: "KV92019485" },
  { id: "t4", month: "June 2025", title: "@amara contributed", label: "@amara Contributed", stamp: "22/07/25, 7:33 AM", amount: 1e5, sign: "+", status: "Successful", date: "22 June, 2025", time: "07:33", ref: "KV92018840" },
  { id: "t5", month: "June 2025", title: "@femi contributed", label: "@femi Contributed", stamp: "22/07/26, 3:45 PM", amount: 5e4, sign: "+", status: "Successful", date: "22 June, 2025", time: "15:45", ref: "KV92018211" }
];
function D() {
  const m = i.useRef(null), [w, r] = i.useState("notifications"), [o, a] = i.useState(null), [c, f] = i.useState(!1), [S, b] = i.useState(!1), [g, d] = i.useState(""), [j, l] = i.useState({ x: 200, y: 600, down: !1, show: !1 }), v = c ? [] : k, p = o && o.kind === "t" ? k.find((t) => t.id === o.id) : null, C = i.useCallback(async (t) => {
    const n = async (u, y) => {
      const x = J(m.current, u);
      x && l({ ...x, down: !1, show: !0 }), await t.wait(800), l((h) => ({ ...h, down: !0 })), await t.wait(150), l((h) => ({ ...h, down: !1 })), y && y(), await t.wait(500);
    };
    r("notifications"), a(null), f(!1), d("Each notification says what changed"), l({ x: 330, y: 700, down: !1, show: !1 }), await t.wait(1800), await n('[data-n="update"]', () => a({ kind: "n", id: "update" })), d("Tap for the numbers behind it"), await t.wait(2800), await n(".ks-sheet .ks-btn--primary", () => a(null)), d("The wallet keeps a receipt for every movement"), await t.wait(500), r("wallet"), l((u) => ({ ...u, show: !1 })), await t.wait(1700), await n('[data-t="t3"]', () => a({ kind: "t", id: "t3" })), d("A failed withdrawal says so, with its reference"), await t.wait(3e3), await n(".ks-sheet .ks-btn--primary", () => a(null)), l((u) => ({ ...u, show: !1 })), await t.wait(800);
  }, []), s = _(C, m), N = () => {
    s.takeOver(), r("notifications"), a(null), f(!1), d("");
  }, T = () => {
    var t;
    try {
      (t = navigator.clipboard) == null || t.writeText(p.ref);
    } catch {
    }
    b(!0), setTimeout(() => b(!1), 1500);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "kd", children: [
    /* @__PURE__ */ e.jsx(O, { tone: "plum", hint: g || (s.supported ? "" : "Tap a notification"), auto: s.supported ? s : null, caption: "Notifications and wallet", children: /* @__PURE__ */ e.jsx("div", { ref: m, onPointerDownCapture: s.takeOver, children: /* @__PURE__ */ e.jsxs(W, { label: "Kova: notifications and wallet", touch: j, children: [
      w === "notifications" ? /* @__PURE__ */ e.jsx(K, { items: R, onOpen: (t) => a({ kind: "n", id: t }) }) : /* @__PURE__ */ e.jsx(M, { balance: 25e4, txns: v, empty: c, onOpen: (t) => a({ kind: "t", id: t }) }),
      /* @__PURE__ */ e.jsxs(B, { children: [
        o && o.kind === "n" && o.id === "update" && /* @__PURE__ */ e.jsx(E, { before: 1666667, after: 1e6, paid: 1666667, refund: 666667, owes: 0, completed: !1, onDone: () => a(null) }, "n"),
        p && /* @__PURE__ */ e.jsx(P, { t: p, copied: S, onCopy: T, onClose: () => a(null) }, p.id)
      ] })
    ] }) }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "kd__side", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "Open things up" }),
      /* @__PURE__ */ e.jsx("p", { children: "Tap a notification to see the breakdown behind it, or switch to the wallet and open a transaction to see its receipt. Close a sheet with its button, by tapping outside, or with Escape." }),
      /* @__PURE__ */ e.jsxs("div", { className: "kd__row", role: "tablist", "aria-label": "Screen", children: [
        [["notifications", "Notifications"], ["wallet", "Wallet"]].map(([t, n]) => /* @__PURE__ */ e.jsx("button", { type: "button", role: "tab", "aria-selected": w === t, "aria-pressed": w === t, className: "kd__btn", onClick: () => {
          s.takeOver(), r(t), a(null);
        }, children: n }, t)),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "kd__btn", "aria-pressed": c, onClick: () => {
          s.takeOver(), r("wallet"), a(null), f((t) => !t);
        }, children: c ? "Wallet is empty" : "Show an empty wallet" }),
        /* @__PURE__ */ e.jsx(A, { onClick: N })
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "kd__note", children: "Notification and receipt wording follow the Kova designs. Amounts and names are demo data, and nothing here moves money." })
    ] })
  ] });
}
export {
  D as default
};
