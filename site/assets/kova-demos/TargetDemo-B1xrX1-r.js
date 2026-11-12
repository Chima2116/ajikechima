import { r as c, j as e } from "./main-XDZl4Uji.js";
import { n as p, s as g, e as _, h as l, N as w, R as N, g as S, P as C } from "./ui-gwIoUBjj.js";
import { N as O, S as T, B as Y } from "./screens-dZ4i7Gj5.js";
const m = 5e6, y = 3, u = p(m, y)[0], h = { total: m, count: 5, completed: !1 }, R = [{ id: "update", title: "Contribution Updated", text: "The Group Holiday target was updated. You’ve exceeded it, so your contribution is complete. Your refund goes to your kova wallet once the payout is completed.", time: "now" }];
function A() {
  const x = c.useRef(null), [s, n] = c.useState(h), [v, d] = c.useState(""), f = p(m, y)[0], i = p(s.total, s.count)[0], o = g([i], [u])[0], b = c.useCallback(async (t) => {
    n(h), d("Two people joined. The goal total stayed the same"), await t.wait(2800);
    for (const a of [4, 3])
      n((k) => ({ ...k, count: a })), d(a === 4 ? "With one fewer member, the share goes up and the refund shrinks" : "Back to three: your share equals what you paid, so no refund"), await t.wait(2300);
    n((a) => ({ ...a, count: 6 })), d("With six members, your refund grows"), await t.wait(2600), n((a) => ({ ...a, count: 5, completed: !0 })), d("Once the payout completes, the refund lands in your wallet"), await t.wait(3200);
  }, []), r = _(b, x), j = (t) => {
    r.takeOver(), n((a) => ({ ...a, ...t, completed: !1 })), d("");
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "kd kd--rev", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "kd__side", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "Change the target" }),
      /* @__PURE__ */ e.jsx("p", { children: "Group Holiday started as ₦5,000,000 shared by 3 people, and you have paid your full share. Change the goal total or the number of members and see what it does to you." }),
      /* @__PURE__ */ e.jsxs("label", { className: "kd__label", htmlFor: "kv-total", children: [
        "Goal total: ",
        /* @__PURE__ */ e.jsx("b", { style: { color: "var(--ink)" }, children: l(s.total) })
      ] }),
      /* @__PURE__ */ e.jsx("input", { id: "kv-total", className: "kd__range", type: "range", min: 3e6, max: 6e6, step: 25e4, value: s.total, onChange: (t) => j({ total: +t.target.value }) }),
      /* @__PURE__ */ e.jsxs("label", { className: "kd__label", htmlFor: "kv-count", children: [
        "Members: ",
        /* @__PURE__ */ e.jsx("b", { style: { color: "var(--ink)" }, children: s.count })
      ] }),
      /* @__PURE__ */ e.jsx("input", { id: "kv-count", className: "kd__range", type: "range", min: 2, max: 8, step: 1, value: s.count, onChange: (t) => j({ count: +t.target.value }) }),
      /* @__PURE__ */ e.jsxs("dl", { className: "kd__stat", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("dt", { children: "Your share before" }),
          /* @__PURE__ */ e.jsx("dd", { children: l(f) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("dt", { children: "Your share now" }),
          /* @__PURE__ */ e.jsx("dd", { children: /* @__PURE__ */ e.jsx(w, { value: i }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("dt", { children: o.owes > 0 ? "You now owe" : "Refund" }),
          /* @__PURE__ */ e.jsx("dd", { children: /* @__PURE__ */ e.jsx(w, { value: o.owes > 0 ? o.owes : o.refund }) })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "kd__note", "aria-live": "polite", children: o.refund > 0 ? `You paid ${l(u)} and your share is now ${l(i)}, so ${l(o.refund)} comes back to you. It’s credited to your Kova wallet once the payout has been completed, not before.` : o.owes > 0 ? `Your share rose to ${l(i)}, so you owe ${l(o.owes)} more. Nothing is refunded.` : "Your share is unchanged, so there’s nothing to refund or pay." }),
      /* @__PURE__ */ e.jsxs("div", { className: "kd__row", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "kd__btn", "aria-pressed": s.completed, disabled: o.refund === 0, onClick: () => {
          r.takeOver(), n((t) => ({ ...t, completed: !t.completed }));
        }, children: s.completed ? "Payout completed" : "Complete the payout" }),
        /* @__PURE__ */ e.jsx(N, { onClick: () => {
          r.takeOver(), n(h), d("");
        } })
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "kd__note", children: "Demo figures, chosen so the arithmetic is exact. Shares are whole naira, and any leftover naira goes to the first members so totals always add up." })
    ] }),
    /* @__PURE__ */ e.jsx(S, { tone: "ember", hint: v || (r.supported ? "" : "Move the sliders"), auto: r.supported ? r : null, caption: "When the numbers change", children: /* @__PURE__ */ e.jsx("div", { ref: x, onPointerDownCapture: r.takeOver, children: /* @__PURE__ */ e.jsxs(C, { label: "Kova: you've completed your contribution", children: [
      /* @__PURE__ */ e.jsx(O, { items: R, onOpen: () => {
      } }),
      /* @__PURE__ */ e.jsx(T, { children: /* @__PURE__ */ e.jsx(Y, { before: f, after: i, paid: u, refund: o.refund, owes: o.owes, completed: s.completed, onDone: () => {
      } }, "b") })
    ] }) }) })
  ] });
}
export {
  A as default
};
