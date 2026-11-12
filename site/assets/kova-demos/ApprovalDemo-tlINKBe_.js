import { r as p, j as e } from "./main-XDZl4Uji.js";
import { j as I, k as W, l as A, e as J, g as L, P as M, h as U, r as V, R as G, i as K } from "./ui-gwIoUBjj.js";
import { H as z, S as Q, c as X } from "./screens-dZ4i7Gj5.js";
const k = [{ name: "You", av: "you" }, { name: "@cynthia.fern", av: "cynthia" }, { name: "@samuel.j", av: "samuel" }, { name: "@Bobrisky", av: "bobrisky" }, { name: "@Franco", av: "franco" }], c = 0, b = ["waiting", "approved", "approved", "approved", "waiting"], Z = [{ name: "Adebanke Johnson", no: "0023489728", bank: "Stanbic IBTC" }, { name: "Adebanke Johnson", no: "0148820365", bank: "Access Bank" }], $ = 5e6, ee = 5e4;
function ne() {
  const g = p.useRef(null), [i, l] = p.useState(b), [S, a] = p.useState(null), [C, E] = p.useState(0), [R, u] = p.useState(""), [Y, f] = p.useState(""), [q, v] = p.useState({ x: 200, y: 600, down: !1, show: !1 }), o = I(i), h = W(i), w = i.length, O = i.indexOf("rejected"), D = h / w * 100, d = i.findIndex((t, s) => t === "waiting" && s !== c), x = (t, s) => {
    l((r) => A(r, t, s)), f(`${k[t].name} ${s === "approved" ? "approved" : "rejected the payout"}.`);
  };
  let m, j, _ = { text: `${h}/${w} received.`, pct: D }, y;
  o === "approved" ? (m = "All approvals received", j = "Funds will now be processed.", _ = null, y = () => a("done")) : o === "declined" ? (m = O === c ? "You’ve rejected this payout" : `${k[O].name} rejected this payout`, j = "won’t proceed.", _ = { text: "Stopped", pct: 100, bad: !0 }, y = () => a("declined")) : i[c] === "approved" ? (m = "You’ve approved the payout", j = `Waiting for ${w - h} more approval${w - h === 1 ? "" : "s"}.`, y = () => a("view")) : (m = "Your approval is required", j = "The group is waiting for your approval.", y = () => a("approve"));
  const B = [
    { key: "approval", kova: !0, icon: "wallet", who: "@kova", action: m, detail: j, progress: _, onClick: y },
    { key: "refund", who: "You", action: "Refund Initated", detail: "NGN 833,333 credited to kova wallet", icon: "refund" },
    { key: "updated", who: "You", action: "Contribution amounts updated", detail: "Equal Split", icon: "list" }
  ], F = () => {
    n.takeOver(), l(b), a(null), E(0), u(""), f("Demo reset.");
  }, H = p.useCallback(async (t) => {
    const s = async (r, T) => {
      const P = K(g.current, r);
      P && v({ ...P, down: !1, show: !0 }), await t.wait(800), v((N) => ({ ...N, down: !0 })), await t.wait(150), v((N) => ({ ...N, down: !1 })), T && T(), await t.wait(500);
    };
    l(b), a(null), u("The group is waiting on you"), v({ x: 330, y: 700, down: !1, show: !1 }), await t.wait(1700), await s('[data-act="approval"]', () => a("approve")), u("You see exactly where the money is going"), await t.wait(2200), u("Everyone must approve. One rejection stops it"), await t.wait(1700), await s("[data-approve]", () => {
      l((r) => A(r, c, "approved")), a(null);
    }), v((r) => ({ ...r, show: !1 })), u("4 of 5. Waiting for one more"), await t.wait(2300), l((r) => A(r, 4, "approved")), u("All five approved. The funds are released"), await t.wait(3400);
  }, []), n = J(H, g);
  return /* @__PURE__ */ e.jsxs("div", { className: "kd", children: [
    /* @__PURE__ */ e.jsx(L, { tone: "teal", hint: R || (n.supported ? "" : "Tap the approval"), auto: n.supported ? n : null, caption: "Payout approvals", children: /* @__PURE__ */ e.jsx("div", { ref: g, onPointerDownCapture: n.takeOver, children: /* @__PURE__ */ e.jsxs(M, { label: "Kova: payout approval", touch: q, children: [
      /* @__PURE__ */ e.jsx(z, { items: B, contribution: 1669167, owed: 833333 }),
      /* @__PURE__ */ e.jsx(Q, { children: S && /* @__PURE__ */ e.jsx(
        X,
        {
          mode: S,
          votes: i,
          people: k,
          account: Z[C],
          amount: $,
          fee: ee,
          canAct: i[c] === "waiting" && o === "pending",
          onClose: () => a(null),
          onApprove: () => {
            x(c, "approved"), a(null);
          },
          onReject: () => {
            x(c, "rejected"), a(null);
          }
        },
        S
      ) })
    ] }) }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "kd__side", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "Run the approval" }),
      /* @__PURE__ */ e.jsxs("p", { children: [
        U($),
        " is waiting to leave the group’s wallet. Every deciding contributor must approve, so the payout moves only when all five have. One rejection stops it, and a stopped payout never shows as processed."
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "kd__row", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "kd__btn", disabled: o !== "pending" || d < 0, onClick: () => {
          n.takeOver(), x(d, "approved");
        }, children: d >= 0 ? `${k[d].name} approves` : "Everyone else has approved" }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "kd__btn", disabled: o !== "pending" || d < 0, onClick: () => {
          n.takeOver(), x(d, "rejected");
        }, children: d >= 0 ? `${k[d].name} rejects` : "No one left to reject" }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "kd__btn", disabled: o === "approved", onClick: () => {
          n.takeOver();
          const t = (C + 1) % 2;
          E(t), l((s) => V(s)), f("Payout account changed. Every approval was reset.");
        }, children: "Change the payout account" }),
        o === "declined" && /* @__PURE__ */ e.jsx("button", { type: "button", className: "kd__btn", onClick: () => {
          n.takeOver(), l(b), f("A new payout request was submitted.");
        }, children: "Submit a new request" }),
        /* @__PURE__ */ e.jsx(G, { onClick: F })
      ] }),
      /* @__PURE__ */ e.jsxs("dl", { className: "kd__stat", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("dt", { children: "Approved" }),
          /* @__PURE__ */ e.jsxs("dd", { children: [
            h,
            " of ",
            w
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("dt", { children: "Payout" }),
          /* @__PURE__ */ e.jsx("dd", { children: o === "approved" ? "Processing" : o === "declined" ? "Declined" : "Not released" })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "kd__note", children: "Changing the payout account resets every approval, so nobody approves one account and finds another used. Nothing here connects to a bank." }),
      /* @__PURE__ */ e.jsx("div", { className: "kd__live", "aria-live": "polite", children: Y })
    ] })
  ] });
}
export {
  ne as default
};
