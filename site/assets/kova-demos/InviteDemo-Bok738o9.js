import { r as n, j as t } from "./main-XDZl4Uji.js";
import { e as I, g as _, P as E, R as N, i as T } from "./ui-gwIoUBjj.js";
import { a as A, I as D, S as P, R as B } from "./screens-dZ4i7Gj5.js";
const S = [
  { id: "chima", name: "@chima", av: null, done: !1 },
  { id: "cynthia", name: "@Cynthia", av: "cynthia", done: !0 }
];
function K() {
  const c = n.useRef(null), [h, o] = n.useState("settings"), [j, a] = n.useState(null), [k, r] = n.useState(!1), [g, w] = n.useState(!1), [b, i] = n.useState(""), [R, d] = n.useState({ x: 200, y: 600, down: !1, show: !1 }), u = S.find((e) => e.id === j), O = n.useCallback(async (e) => {
    var v, m;
    const l = async (f, y) => {
      const x = T(c.current, f);
      x && d({ ...x, down: !1, show: !0 }), await e.wait(800), d((p) => ({ ...p, down: !0 })), await e.wait(150), d((p) => ({ ...p, down: !1 })), y && y(), await e.wait(600);
    };
    o("settings"), a(null), r(!1), w(!1), i("Invite & Earn lives in Settings"), d({ x: 330, y: 700, down: !1, show: !1 }), await e.wait(1800), await l("[data-invite]", () => o("invite")), i("₦2,000 for each friend’s first contribution"), await e.wait(2600), await l("[data-copy]", () => w(!0)), i("One tap to copy your code"), await e.wait(1800), (m = (v = c.current) == null ? void 0 : v.querySelector(".ks-scroll")) == null || m.scrollTo({ top: 999, behavior: "smooth" }), i("Every invite shows where it stands"), await e.wait(1100), await l('[data-ref="chima"]', () => a("chima")), await e.wait(2400), await l("[data-remind]", () => r(!0)), i("A friend who hasn’t paid yet gets a reminder"), d((f) => ({ ...f, show: !1 })), await e.wait(2400), a(null), await e.wait(500), a("cynthia"), i("A finished referral shows the reward earned"), await e.wait(2800), a(null), await e.wait(600);
  }, []), s = I(O, c), C = () => {
    var e;
    try {
      (e = navigator.clipboard) == null || e.writeText("bankybabyy");
    } catch {
    }
    w(!0), setTimeout(() => w(!1), 1800);
  };
  return /* @__PURE__ */ t.jsxs("div", { className: "kd", children: [
    /* @__PURE__ */ t.jsx(_, { hint: b || (s.supported ? "" : "Open Invite & Earn"), auto: s.supported ? s : null, caption: "Invite and earn", children: /* @__PURE__ */ t.jsx("div", { ref: c, onPointerDownCapture: s.takeOver, children: /* @__PURE__ */ t.jsxs(E, { label: "Kova: invite and earn", touch: R, children: [
      h === "settings" ? /* @__PURE__ */ t.jsx(A, { nudge: !0, bio: !1, onNudge: () => {
      }, onBio: () => {
      }, onInvite: () => {
        s.takeOver(), o("invite");
      } }) : /* @__PURE__ */ t.jsx(D, { earnings: 6e3, rows: S, onRow: (e) => {
        s.takeOver(), a(e), r(!1);
      }, copied: g, onCopy: C }),
      /* @__PURE__ */ t.jsx(P, { children: u && /* @__PURE__ */ t.jsx(B, { row: u, reminded: k, onRemind: () => r(!0), onClose: () => a(null) }, u.id) })
    ] }) }) }),
    /* @__PURE__ */ t.jsxs("div", { className: "kd__side", children: [
      /* @__PURE__ */ t.jsx("h4", { children: "From Settings to a reward" }),
      /* @__PURE__ */ t.jsx("p", { children: "Members earn ₦2,000 when a friend joins with their code and makes a first contribution. Each invite is tracked in three steps, so nobody has to wonder whether a reward is coming." }),
      /* @__PURE__ */ t.jsxs("div", { className: "kd__row", children: [
        /* @__PURE__ */ t.jsx("button", { type: "button", className: "kd__btn", onClick: () => {
          s.takeOver(), o(h === "invite" ? "settings" : "invite"), a(null);
        }, children: h === "invite" ? "Back to Settings" : "Open Invite & Earn" }),
        /* @__PURE__ */ t.jsx(N, { onClick: () => {
          s.takeOver(), o("settings"), a(null), r(!1);
        } })
      ] }),
      /* @__PURE__ */ t.jsx("p", { className: "kd__note", children: "Demo only. No invites are sent." })
    ] })
  ] });
}
export {
  K as default
};
