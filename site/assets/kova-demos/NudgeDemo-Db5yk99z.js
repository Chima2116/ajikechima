import { r as a, j as t } from "./main-XDZl4Uji.js";
import { e as E, R as B, g as D, P as F, i as M } from "./ui-gwIoUBjj.js";
import { A as P, a as q, S as W, b as H } from "./screens-dZ4i7Gj5.js";
const I = [
  { name: "You", handle: "@bankybabyy", av: "you", role: "D", admin: !0 },
  { name: "Cynthia Fern", handle: "@cynthia.fern", av: "cynthia", role: "A", owes: 15e5 }
];
function z() {
  const l = a.useRef(null), [w, d] = a.useState("admin"), [x, s] = a.useState(!1), [S, v] = a.useState(!1), [j, n] = a.useState(null), [k, u] = a.useState(!0), [N, C] = a.useState(!1), [A, c] = a.useState(""), [_, o] = a.useState({ x: 200, y: 600, down: !1, show: !1 }), f = a.useRef(0), O = (e) => {
    n(e), clearTimeout(f.current), f.current = setTimeout(() => n(null), 2600);
  }, T = () => {
    s(!1), O("Nudge sent to Cynthia Fern");
  }, R = a.useCallback(async (e) => {
    var g, p;
    const r = async (h, b) => {
      const y = M(l.current, h);
      y && o({ ...y, down: !1, show: !0 }), await e.wait(800), o((m) => ({ ...m, down: !0 })), await e.wait(150), o((m) => ({ ...m, down: !1 })), b && b(), await e.wait(550);
    };
    d("admin"), s(!1), n(null), u(!0), c("Cynthia still owes. An admin can remind her"), o({ x: 330, y: 700, down: !1, show: !1 }), await e.wait(1400), (p = (g = l.current) == null ? void 0 : g.querySelector(".ks-about")) == null || p.scrollTo({ top: 999, behavior: "smooth" }), await e.wait(900), await r("[data-bell]", () => s(!0)), c("A nudge is a quiet reminder, and it asks first"), await e.wait(2200), await r("[data-nudge]", () => {
      s(!1), n("Nudge sent to Cynthia Fern");
    }), c("Confirmed, so you know it went"), o((h) => ({ ...h, show: !1 })), await e.wait(2800), n(null), d("settings"), c("Every member can switch nudge reminders off"), await e.wait(1900), await r("[data-nudge-row] button", () => u(!1)), await e.wait(2400);
  }, []), i = E(R, l);
  return /* @__PURE__ */ t.jsxs("div", { className: "kd kd--rev", children: [
    /* @__PURE__ */ t.jsxs("div", { className: "kd__side", children: [
      /* @__PURE__ */ t.jsx("h4", { children: "Nudge, with consent on both sides" }),
      /* @__PURE__ */ t.jsx("p", { children: "When a member still owes, an admin sees a small bell on their row. Tapping it explains what a nudge is before anything is sent, and a confirmation tells the admin it went. On the other side, every member can switch nudge reminders off in Settings." }),
      /* @__PURE__ */ t.jsxs("div", { className: "kd__row", role: "radiogroup", "aria-label": "Whose view?", children: [
        [["admin", "As the admin"], ["settings", "As a member, in Settings"]].map(([e, r]) => /* @__PURE__ */ t.jsx("button", { type: "button", role: "radio", "aria-checked": w === e, className: "kd__btn", onClick: () => {
          i.takeOver(), d(e), s(!1), n(null);
        }, children: r }, e)),
        /* @__PURE__ */ t.jsx(B, { onClick: () => {
          i.takeOver(), d("admin"), s(!1), n(null), u(!0);
        } })
      ] }),
      /* @__PURE__ */ t.jsx("p", { className: "kd__note", children: "Demo only. Nothing is sent." })
    ] }),
    /* @__PURE__ */ t.jsx(D, { hint: A || (i.supported ? "" : "Tap the bell"), auto: i.supported ? i : null, caption: "Nudge members", children: /* @__PURE__ */ t.jsx("div", { ref: l, onPointerDownCapture: i.takeOver, children: /* @__PURE__ */ t.jsxs(F, { label: "Kova: nudge a member", touch: _, children: [
      w === "admin" ? /* @__PURE__ */ t.jsx(P, { members: I, onBell: () => s(!0), toast: j }) : /* @__PURE__ */ t.jsx(q, { nudge: k, onNudge: () => {
        i.takeOver(), u((e) => !e);
      }, bio: N, onBio: () => C((e) => !e), onInvite: () => {
      } }),
      /* @__PURE__ */ t.jsx(W, { children: x && /* @__PURE__ */ t.jsx(H, { name: "Cynthia Fern", again: S, setAgain: v, onNudge: T, onCancel: () => s(!1) }, "n") })
    ] }) }) })
  ] });
}
export {
  z as default
};
