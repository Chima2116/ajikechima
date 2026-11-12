import { j as s } from "./main-XDZl4Uji.js";
import { A as S, m as v, o as L, h as B, p as T } from "./ui-gwIoUBjj.js";
const t = (e) => Math.round(e).toLocaleString("en-US"), g = ({ n: e, bold: a = !0 }) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
  "NGN ",
  a ? /* @__PURE__ */ s.jsx("b", { children: t(e) }) : t(e)
] }), H = { you: "you", cynthia: "cynthia", samuel: "samuel", bobrisky: "bobrisky", franco: "franco" };
function p({ who: e, name: a = "", size: i = 44 }) {
  const n = H[e];
  if (n) {
    const r = i <= 26 && e !== "you" ? e === "cynthia" ? "cynthia-s" : e : e === "you" && i <= 26 ? "you-s" : n;
    return /* @__PURE__ */ s.jsx("img", { className: "ks-av", src: `../assets/kova/av/${r}.png`, width: i, height: i, alt: "", style: { width: i, height: i } });
  }
  const l = a.replace("@", "").split(/[ .]/).filter(Boolean).slice(0, 2).map((r) => r[0].toUpperCase()).join("");
  return /* @__PURE__ */ s.jsx("span", { className: "ks-av ks-av--ini", style: { width: i, height: i, fontSize: i * 0.36 }, "aria-hidden": "true", children: l });
}
function u({ light: e }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "ks-status" + (e ? " is-light" : ""), "aria-hidden": "true", children: [
    /* @__PURE__ */ s.jsx("span", { children: "9:41" }),
    /* @__PURE__ */ s.jsxs("span", { className: "ks-status__r", children: [
      /* @__PURE__ */ s.jsx("svg", { width: "18", height: "12", viewBox: "0 0 18 12", children: /* @__PURE__ */ s.jsx("path", { fill: "currentColor", d: "M1 8h2.5v3H1zM5.5 6H8v5H5.5zM10 3.5h2.5V11H10zM14.5 1H17v10h-2.5z" }) }),
      /* @__PURE__ */ s.jsx("svg", { width: "17", height: "12", viewBox: "0 0 17 12", children: /* @__PURE__ */ s.jsx("path", { fill: "currentColor", d: "M8.5 2.3c2.2 0 4.2.9 5.7 2.3l1-1.1A9.6 9.6 0 0 0 8.5.8 9.6 9.6 0 0 0 1.8 3.5l1 1.1a8.1 8.1 0 0 1 5.7-2.3zm0 3.4c1.3 0 2.5.5 3.4 1.3l1-1.1a6.6 6.6 0 0 0-4.4-1.7c-1.7 0-3.2.6-4.4 1.7l1 1.1c.9-.8 2.1-1.3 3.4-1.3zM8.5 9l1.8 1.9L8.5 12.5 6.7 10.9z" }) }),
      /* @__PURE__ */ s.jsxs("svg", { width: "26", height: "12", viewBox: "0 0 26 12", children: [
        /* @__PURE__ */ s.jsx("rect", { x: ".5", y: ".5", width: "22", height: "11", rx: "3.2", fill: "none", stroke: "currentColor", opacity: ".4" }),
        /* @__PURE__ */ s.jsx("rect", { x: "2", y: "2", width: "19", height: "8", rx: "2", fill: "currentColor" }),
        /* @__PURE__ */ s.jsx("path", { d: "M24 4v4c.8-.3 1.4-1 1.4-2s-.6-1.7-1.4-2z", fill: "currentColor", opacity: ".45" })
      ] })
    ] })
  ] });
}
const N = ({ light: e }) => /* @__PURE__ */ s.jsx("i", { className: "ks-homebar" + (e ? " is-light" : ""), "aria-hidden": "true" }), f = ({ light: e }) => /* @__PURE__ */ s.jsx("span", { className: "ks-back" + (e ? " is-light" : ""), "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("svg", { width: "18", height: "18", viewBox: "0 0 18 18", children: /* @__PURE__ */ s.jsx("path", { d: "M11 3.5 5.5 9l5.5 5.5", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) }) });
function y({ children: e, onClose: a, label: i, flush: n }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "ks-over", children: [
    /* @__PURE__ */ s.jsx(v.div, { className: "ks-scrim", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.3 }, onClick: a }),
    /* @__PURE__ */ s.jsx(v.div, { className: "ks-sheet" + (n ? " is-flush" : ""), role: "dialog", "aria-modal": "true", "aria-label": i, initial: { y: "104%" }, animate: { y: 0 }, exit: { y: "104%" }, transition: L, children: e })
  ] });
}
const I = ({ children: e }) => /* @__PURE__ */ s.jsx(S, { children: e }), G = ({ onClick: e }) => /* @__PURE__ */ s.jsx("button", { type: "button", className: "ks-x", onClick: e, "aria-label": "Close", children: /* @__PURE__ */ s.jsx("svg", { width: "10", height: "10", viewBox: "0 0 10 10", children: /* @__PURE__ */ s.jsx("path", { d: "M2 2l6 6M8 2L2 8", stroke: "#fff", strokeWidth: "1.6", strokeLinecap: "round" }) }) }), k = ({ kind: e = "primary", children: a, ...i }) => /* @__PURE__ */ s.jsx("button", { type: "button", className: "ks-btn ks-btn--" + e, ...i, children: a });
function $({ members: e, amounts: a, total: i, paid: n, refunds: l, owes: r, onEdit: c, ready: j, step: d = 4 }) {
  const m = Math.max(0, 3 - e.length);
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(u, {}),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-top", children: [
      /* @__PURE__ */ s.jsx(f, {}),
      /* @__PURE__ */ s.jsx("span", { className: "ks-steps", "aria-hidden": "true", children: [1, 2, 3, 4, 5, 6].map((h) => /* @__PURE__ */ s.jsx("i", { className: h < d ? "on" : h === d ? "cur" : "" }, h)) }),
      /* @__PURE__ */ s.jsx("span", { className: "ks-link", children: "Cancel" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-scroll ks-pad", style: { top: 118, bottom: 92 }, children: [
      /* @__PURE__ */ s.jsx("h5", { className: "ks-h", children: "Invite members to your goal" }),
      /* @__PURE__ */ s.jsxs("p", { className: "ks-sub", children: [
        "Invite members from your group and set amounts for each member. They’ll receive an invitation to join ",
        /* @__PURE__ */ s.jsx("b", { children: "House bills." })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-goal", children: [
        /* @__PURE__ */ s.jsxs("span", { children: [
          /* @__PURE__ */ s.jsx("small", { children: "Total Goal Target" }),
          /* @__PURE__ */ s.jsx("b", { children: B(i) })
        ] }),
        /* @__PURE__ */ s.jsxs("span", { className: "r", children: [
          /* @__PURE__ */ s.jsx("small", { children: "Goal" }),
          /* @__PURE__ */ s.jsx("b", { children: "Group Holiday" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-row ks-between ks-sec", children: [
        /* @__PURE__ */ s.jsx("h6", { children: "Members" }),
        /* @__PURE__ */ s.jsx("span", { className: "ks-link", children: "Add members" })
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "ks-cap", children: "Tap on each member to edit" }),
      /* @__PURE__ */ s.jsx("ul", { className: "ks-cards", children: /* @__PURE__ */ s.jsx(S, { initial: !1, children: e.map((h, o) => /* @__PURE__ */ s.jsx(v.li, { layout: !0, transition: { duration: 0.28, ease: "easeOut" }, initial: { opacity: 0, y: 14, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, scale: 0.96 }, children: /* @__PURE__ */ s.jsxs("button", { type: "button", className: "ks-mem", "data-m": h.id, onClick: () => c(h.id), "aria-label": `Edit ${h.name}, ${B(a[o])}`, children: [
        /* @__PURE__ */ s.jsxs("span", { className: "ks-row", children: [
          /* @__PURE__ */ s.jsx(p, { who: h.av, name: h.name, size: 44 }),
          /* @__PURE__ */ s.jsxs("span", { className: "ks-grow", children: [
            /* @__PURE__ */ s.jsx("b", { children: h.name }),
            /* @__PURE__ */ s.jsx("small", { children: h.handle })
          ] }),
          /* @__PURE__ */ s.jsxs("span", { className: "ks-col-r", children: [
            /* @__PURE__ */ s.jsx("span", { className: "ks-link", children: "Edit" }),
            /* @__PURE__ */ s.jsx("span", { className: "ks-chip " + (h.fixed != null ? "is-manual" : ""), children: h.fixed != null ? "Manual Split" : "Kova Split" })
          ] })
        ] }),
        /* @__PURE__ */ s.jsx("i", { className: "ks-rule" }),
        /* @__PURE__ */ s.jsxs("span", { className: "ks-row ks-between ks-fund", children: [
          n[o] > 0 && /* @__PURE__ */ s.jsxs("span", { children: [
            /* @__PURE__ */ s.jsx("small", { children: "Already Funded" }),
            /* @__PURE__ */ s.jsx("span", { className: "ks-val", children: /* @__PURE__ */ s.jsx(g, { n: n[o] }) })
          ] }),
          /* @__PURE__ */ s.jsxs("span", { className: n[o] > 0 ? "r" : "", children: [
            /* @__PURE__ */ s.jsx("small", { children: "Suggested Target" }),
            /* @__PURE__ */ s.jsxs("span", { className: "ks-val", children: [
              /* @__PURE__ */ s.jsx(g, { n: a[o] }),
              " ",
              /* @__PURE__ */ s.jsxs("em", { className: "ks-pct", children: [
                T(a[o], i),
                "%"
              ] })
            ] })
          ] })
        ] }),
        l[o] > 0 && /* @__PURE__ */ s.jsxs("span", { className: "ks-strip", children: [
          "Refund due for ",
          /* @__PURE__ */ s.jsx(g, { n: l[o], bold: !1 })
        ] }),
        r[o] > 0 && n[o] > 0 && /* @__PURE__ */ s.jsxs("span", { className: "ks-strip is-owe", children: [
          /* @__PURE__ */ s.jsx(g, { n: r[o], bold: !1 }),
          " still to fund"
        ] })
      ] }) }, h.id)) }) }),
      m > 0 && /* @__PURE__ */ s.jsxs("p", { className: "ks-note", children: [
        "Invite ",
        /* @__PURE__ */ s.jsx("b", { children: m }),
        " more members from your group."
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "ks-foot", children: /* @__PURE__ */ s.jsx(k, { kind: j ? "primary" : "off", disabled: !j, children: "Continue" }) }),
    /* @__PURE__ */ s.jsx(N, {})
  ] });
}
function V({ member: e, total: a, unit: i, setUnit: n, raw: l, setRaw: r, amount: c, pct: j, v: d, preview: m, onSave: h, onCancel: o, onAuto: M }) {
  return /* @__PURE__ */ s.jsxs(y, { onClose: o, label: `Set ${e.name}'s contribution`, children: [
    /* @__PURE__ */ s.jsx(G, { onClick: o }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-edit", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "ks-ctr", children: [
        /* @__PURE__ */ s.jsx(p, { who: e.av, name: e.name, size: 64 }),
        /* @__PURE__ */ s.jsx("b", { className: "ks-nm", children: e.name }),
        /* @__PURE__ */ s.jsx("small", { className: "ks-hd", children: e.handle })
      ] }),
      /* @__PURE__ */ s.jsx("i", { className: "ks-rule" }),
      /* @__PURE__ */ s.jsx("p", { className: "ks-p", children: "Set this member’s contribution by amount or percentage. Changes will recalculate the remaining Kova Split contributions equally." }),
      /* @__PURE__ */ s.jsxs("span", { className: "ks-badge", children: [
        "Total Goal Target: ",
        /* @__PURE__ */ s.jsx(g, { n: a, bold: !1 })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-inputs", children: [
        /* @__PURE__ */ s.jsxs("label", { className: "ks-in ks-in--a", children: [
          /* @__PURE__ */ s.jsx("span", { className: "sr", children: "Amount in naira" }),
          /* @__PURE__ */ s.jsx("input", { inputMode: "numeric", value: i === "amount" ? l === "" ? "" : t(+l) : t(c || 0), onFocus: () => n("amount"), onChange: (x) => {
            n("amount"), r(x.target.value.replace(/[^\d]/g, ""));
          }, "aria-invalid": !d.ok, "data-f": "amount" })
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "ks-or", children: "or" }),
        /* @__PURE__ */ s.jsxs("label", { className: "ks-in ks-in--p", children: [
          /* @__PURE__ */ s.jsx("span", { className: "sr", children: "Percentage" }),
          /* @__PURE__ */ s.jsx("input", { inputMode: "decimal", value: i === "percentage" ? l : String(j), onFocus: () => {
            n("percentage"), r(String(j));
          }, onChange: (x) => {
            n("percentage"), r(x.target.value.replace(/[^\d.]/g, ""));
          }, "aria-invalid": !d.ok }),
          i === "percentage" ? /* @__PURE__ */ s.jsx("i", { children: "%" }) : /* @__PURE__ */ s.jsx("i", { children: "%" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "ks-info" + (d.ok ? "" : " is-err"), role: d.ok ? void 0 : "alert", children: d.ok ? "Once you change this amount, it becomes fixed and won’t be affected by future automatic split changes." : d.error }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-prev", children: [
        /* @__PURE__ */ s.jsx("small", { children: "Live Recalculation Preview" }),
        m.map(({ x, a: b }) => /* @__PURE__ */ s.jsxs("span", { className: "ks-prow", children: [
          /* @__PURE__ */ s.jsx(p, { who: x.av, name: x.name, size: 20 }),
          /* @__PURE__ */ s.jsx("b", { children: x.id === e.id && x.name === "You" ? "You" : x.name }),
          /* @__PURE__ */ s.jsx("span", { className: "ks-sp" }),
          /* @__PURE__ */ s.jsxs("span", { children: [
            /* @__PURE__ */ s.jsx(g, { n: b, bold: !1 }),
            " (",
            T(b, a),
            "%)"
          ] })
        ] }, x.id))
      ] }),
      /* @__PURE__ */ s.jsx(k, { kind: d.ok ? "primary" : "off", disabled: !d.ok, onClick: h, children: "Save Changes" }),
      e.fixed != null ? /* @__PURE__ */ s.jsx(k, { kind: "plain", onClick: M, children: "Back to automatic split" }) : /* @__PURE__ */ s.jsx(k, { kind: "plain", onClick: o, children: "Cancel" })
    ] })
  ] });
}
const C = ({ pct: e, done: a }) => /* @__PURE__ */ s.jsx("span", { className: "ks-ring" + (a ? " is-done" : ""), "aria-hidden": "true", children: a ? /* @__PURE__ */ s.jsx("svg", { width: "16", height: "16", viewBox: "0 0 16 16", children: /* @__PURE__ */ s.jsx("path", { d: "M3.5 8.4 6.6 11.5 12.5 5", fill: "none", stroke: "#fff", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }) : `${e}%` }), z = ({ icon: e }) => /* @__PURE__ */ s.jsx("i", { className: "ks-bdg", "aria-hidden": "true", children: /* @__PURE__ */ s.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 12 12", children: [
  /* @__PURE__ */ s.jsx("rect", { x: "2", y: "2.5", width: "8", height: "7", rx: "1.6", fill: "none", stroke: "#fff", strokeWidth: "1.2" }),
  e === "wallet" ? /* @__PURE__ */ s.jsx("path", { d: "M3.5 6h5", stroke: "#fff", strokeWidth: "1.2" }) : /* @__PURE__ */ s.jsx("path", { d: "M4 5h4", stroke: "#fff", strokeWidth: "1.2" })
] }) });
function q({ items: e, contribution: a = 1669167, owed: i = 833333, onApprove: n }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "ks-hero", children: [
      /* @__PURE__ */ s.jsx(u, { light: !0 }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-herotop", children: [
        /* @__PURE__ */ s.jsx(f, { light: !0 }),
        /* @__PURE__ */ s.jsxs("span", { className: "ks-ctr2", children: [
          /* @__PURE__ */ s.jsx("small", { children: "The Girls" }),
          /* @__PURE__ */ s.jsx("b", { children: "Group Holiday" })
        ] }),
        /* @__PURE__ */ s.jsx("i", { className: "ks-dots", "aria-hidden": "true", children: "•••" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-stats", children: [
        /* @__PURE__ */ s.jsxs("span", { children: [
          /* @__PURE__ */ s.jsx("small", { children: "Total Goal" }),
          /* @__PURE__ */ s.jsx("b", { children: "NGN 5,000,000" }),
          /* @__PURE__ */ s.jsx("em", { children: "NGN 3,500,000 left" }),
          /* @__PURE__ */ s.jsx(C, { pct: 0 })
        ] }),
        /* @__PURE__ */ s.jsx("i", { className: "ks-vr" }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          /* @__PURE__ */ s.jsx("small", { children: "Your Contribution" }),
          /* @__PURE__ */ s.jsxs("b", { children: [
            "NGN ",
            t(a)
          ] }),
          /* @__PURE__ */ s.jsxs("em", { children: [
            "NGN ",
            t(i),
            " owed"
          ] }),
          /* @__PURE__ */ s.jsx(C, { done: !0 })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-heroBtns", children: [
        /* @__PURE__ */ s.jsx("span", { className: "ks-hb", children: "View breakdown" }),
        /* @__PURE__ */ s.jsx("span", { className: "ks-hb is-w", children: "Add to goal" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-tabs2", children: [
      /* @__PURE__ */ s.jsxs("span", { className: "on", children: [
        "Activity ",
        /* @__PURE__ */ s.jsx("i", { className: "ks-dot" })
      ] }),
      /* @__PURE__ */ s.jsx("span", { children: "About" }),
      /* @__PURE__ */ s.jsx("i", { className: "ks-uline" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-scroll ks-pad", style: { top: 414, bottom: 0 }, children: [
      /* @__PURE__ */ s.jsx("h6", { className: "ks-today", children: "Today" }),
      /* @__PURE__ */ s.jsx("ul", { className: "ks-acts", children: /* @__PURE__ */ s.jsx(S, { initial: !1, children: e.map((l) => /* @__PURE__ */ s.jsx(v.li, { layout: !0, transition: { duration: 0.3, ease: "easeOut" }, initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, children: /* @__PURE__ */ s.jsxs("button", { type: "button", className: "ks-act", "data-act": l.key, onClick: l.onClick, disabled: !l.onClick, children: [
        /* @__PURE__ */ s.jsxs("span", { className: "ks-actav", children: [
          l.kova ? /* @__PURE__ */ s.jsx("span", { className: "ks-kova", "aria-hidden": "true", children: /* @__PURE__ */ s.jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", children: [
            /* @__PURE__ */ s.jsx("path", { d: "M4 14.5 10 3l6 11.5H4z", fill: "#fff", opacity: ".9" }),
            /* @__PURE__ */ s.jsx("circle", { cx: "10", cy: "13", r: "2", fill: "#13002e" })
          ] }) }) : /* @__PURE__ */ s.jsx(p, { who: "you", size: 40 }),
          /* @__PURE__ */ s.jsx(z, { icon: l.icon })
        ] }),
        /* @__PURE__ */ s.jsxs("span", { className: "ks-actx", children: [
          /* @__PURE__ */ s.jsxs("span", { className: "ks-row ks-between", children: [
            /* @__PURE__ */ s.jsx("b", { children: l.who }),
            /* @__PURE__ */ s.jsx("small", { className: "ks-now", children: "now" })
          ] }),
          /* @__PURE__ */ s.jsxs("span", { className: "ks-line", children: [
            /* @__PURE__ */ s.jsx("span", { className: "g", children: l.action }),
            /* @__PURE__ */ s.jsx("i", { className: "ks-bul" }),
            /* @__PURE__ */ s.jsx("span", { children: l.detail })
          ] }),
          l.progress && /* @__PURE__ */ s.jsxs("span", { className: "ks-prog", children: [
            /* @__PURE__ */ s.jsxs("span", { className: "ks-row ks-between", children: [
              /* @__PURE__ */ s.jsx("small", { children: "Approval Progress" }),
              /* @__PURE__ */ s.jsx("small", { className: "d", children: l.progress.text })
            ] }),
            /* @__PURE__ */ s.jsx("span", { className: "ks-bar", children: /* @__PURE__ */ s.jsx(v.i, { initial: !1, animate: { width: `${l.progress.pct}%` }, transition: { duration: 0.5, ease: "easeOut" }, className: l.progress.bad ? "bad" : "" }) })
          ] })
        ] })
      ] }) }, l.key)) }) })
    ] }),
    /* @__PURE__ */ s.jsx(N, {})
  ] });
}
const A = { approved: ["Approved", "ok"], waiting: ["Pending", "wait"], rejected: ["Rejected", "no"] };
function O({ mode: e, votes: a, people: i, account: n, amount: l, fee: r, onApprove: c, onReject: j, onClose: d, canAct: m }) {
  const h = a.filter((x) => x === "approved").length, o = {
    approve: ["Approve payout", "Please confirm you approve sending the payout to the provided account."],
    view: ["Payout Approval", "Waiting for remaining deciding contributors, funds will be released once target approvals are met"],
    done: ["🎉 All Approvals Received", "The payout has received all required approvals. Funds are now being processed."],
    declined: ["Payout Declined", "This payout won’t proceed until a new request is submitted."]
  }[e], M = e !== "done";
  return /* @__PURE__ */ s.jsxs(y, { onClose: d, label: o[0], children: [
    /* @__PURE__ */ s.jsx(G, { onClick: d }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-appr", children: [
      e === "approve" && /* @__PURE__ */ s.jsx("span", { className: "ks-shield", "aria-hidden": "true", children: /* @__PURE__ */ s.jsxs("svg", { width: "40", height: "42", viewBox: "0 0 40 42", children: [
        /* @__PURE__ */ s.jsx("path", { d: "M20 1 4 7v11c0 11 7 20 16 23 9-3 16-12 16-23V7z", fill: "#13002e" }),
        /* @__PURE__ */ s.jsx("path", { d: "m13 21 5 5 9-10", fill: "none", stroke: "#fff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" })
      ] }) }),
      /* @__PURE__ */ s.jsx("h5", { className: "ks-h2" + (e === "approve" ? "" : " is-t"), children: o[0] }),
      /* @__PURE__ */ s.jsx("p", { className: "ks-p", children: o[1] }),
      M && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("dl", { className: "ks-dl", children: [
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("dt", { children: "Account name:" }),
            /* @__PURE__ */ s.jsx("dd", { children: n.name })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("dt", { children: "Account number:" }),
            /* @__PURE__ */ s.jsx("dd", { children: n.no })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx("dt", { children: "Bank" }),
            /* @__PURE__ */ s.jsx("dd", { children: n.bank })
          ] })
        ] }),
        /* @__PURE__ */ s.jsx("i", { className: "ks-rule" }),
        /* @__PURE__ */ s.jsxs("div", { className: "ks-row ks-between ks-pay", children: [
          /* @__PURE__ */ s.jsxs("span", { children: [
            /* @__PURE__ */ s.jsx("small", { children: "Payout amount:" }),
            /* @__PURE__ */ s.jsxs("b", { children: [
              "NGN ",
              t(l)
            ] })
          ] }),
          e === "approve" && /* @__PURE__ */ s.jsxs("span", { children: [
            /* @__PURE__ */ s.jsx("small", { children: "Fees:" }),
            /* @__PURE__ */ s.jsx("b", { children: t(r) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-row ks-between ks-dh", children: [
        /* @__PURE__ */ s.jsx("b", { children: "Deciding Contributors" }),
        /* @__PURE__ */ s.jsxs("small", { children: [
          h,
          "/",
          a.length,
          " received."
        ] })
      ] }),
      /* @__PURE__ */ s.jsx("ul", { className: "ks-voters", children: i.map((x, b) => /* @__PURE__ */ s.jsxs("li", { children: [
        /* @__PURE__ */ s.jsx(p, { who: x.av, name: x.name, size: 20 }),
        /* @__PURE__ */ s.jsx("span", { className: "ks-grow", children: x.name }),
        /* @__PURE__ */ s.jsx(v.span, { layout: !0, initial: { scale: 0.85, opacity: 0.4 }, animate: { scale: 1, opacity: 1 }, className: "ks-pill is-" + A[a[b]][1], children: A[a[b]][0] }, a[b])
      ] }, x.name)) }),
      e === "approve" && m && /* @__PURE__ */ s.jsxs("div", { className: "ks-two", children: [
        /* @__PURE__ */ s.jsx(k, { kind: "danger", onClick: j, children: "Reject" }),
        /* @__PURE__ */ s.jsx(k, { kind: "primary", onClick: c, "data-approve": !0, children: "Approve" })
      ] })
    ] })
  ] });
}
function D({ items: e, onOpen: a }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(u, {}),
    /* @__PURE__ */ s.jsx("div", { className: "ks-top", children: /* @__PURE__ */ s.jsx(f, {}) }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-scroll ks-pad", style: { top: 118, bottom: 0 }, children: [
      /* @__PURE__ */ s.jsx("h5", { className: "ks-h", children: "Notifications" }),
      /* @__PURE__ */ s.jsx("p", { className: "ks-sub", children: "Stay on top of updates, contributions, and goal activity. Tap any notification to see more details." }),
      /* @__PURE__ */ s.jsx("ul", { className: "ks-nlist", children: e.map((i) => /* @__PURE__ */ s.jsx("li", { children: /* @__PURE__ */ s.jsxs("button", { type: "button", className: "ks-n", "data-n": i.id, onClick: () => a(i.id), children: [
        /* @__PURE__ */ s.jsx("span", { className: "ks-nic", "aria-hidden": "true", children: i.id === "update" ? /* @__PURE__ */ s.jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", children: [
          /* @__PURE__ */ s.jsx("circle", { cx: "10", cy: "10", r: "7", fill: "none", stroke: "#fff", strokeWidth: "1.4" }),
          /* @__PURE__ */ s.jsx("circle", { cx: "10", cy: "10", r: "3.6", fill: "none", stroke: "#fff", strokeWidth: "1.4" }),
          /* @__PURE__ */ s.jsx("circle", { cx: "10", cy: "10", r: "1", fill: "#fff" })
        ] }) : /* @__PURE__ */ s.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 18 18", children: [
          /* @__PURE__ */ s.jsx("path", { d: "M9 2 3 4.5v4.2C3 12.4 5.6 15.4 9 16.5c3.4-1.1 6-4.1 6-7.8V4.5z", fill: "none", stroke: "#fff", strokeWidth: "1.4" }),
          /* @__PURE__ */ s.jsx("path", { d: "m6.5 9 2 2 3.5-4", fill: "none", stroke: "#fff", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" })
        ] }) }),
        /* @__PURE__ */ s.jsxs("span", { className: "ks-ntx", children: [
          /* @__PURE__ */ s.jsx("b", { children: i.title }),
          /* @__PURE__ */ s.jsx("span", { children: i.text }),
          /* @__PURE__ */ s.jsx("small", { children: i.time })
        ] })
      ] }) }, i.id)) })
    ] }),
    /* @__PURE__ */ s.jsx(N, {})
  ] });
}
function _({ before: e, after: a, paid: i, refund: n, owes: l, completed: r, onDone: c }) {
  const j = n > 0;
  return /* @__PURE__ */ s.jsx(y, { onClose: c, label: "Contribution breakdown", flush: !0, children: /* @__PURE__ */ s.jsxs("div", { className: "ks-brk", children: [
    /* @__PURE__ */ s.jsx("h5", { className: "ks-h2", children: j ? "You’ve completed your contribution" : l > 0 ? "Your contribution has changed" : "Contribution Breakdown" }),
    /* @__PURE__ */ s.jsx("p", { className: "ks-p2", children: j ? "Your contribution target has been reduced. You’ve met the new requirement." : l > 0 ? "Your target has increased. You have a little more to contribute." : "Nothing has changed." }),
    /* @__PURE__ */ s.jsx("h6", { className: "ks-bt", children: "Contribution Breakdown" }),
    /* @__PURE__ */ s.jsxs("dl", { className: "ks-kv", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Previous Target" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          "NGN ",
          t(e)
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "New Target" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          "NGN ",
          t(a)
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Amount Contributed" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          "NGN ",
          t(i)
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: l > 0 ? "Still to pay" : "Refund Credited" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          "NGN ",
          t(l > 0 ? l : n)
        ] })
      ] })
    ] }),
    j && /* @__PURE__ */ s.jsx("p", { className: "ks-info", children: r ? `NGN ${t(n)} has been credited to your kova wallet.` : `NGN ${t(n)} refund will be credited to your kova wallet once payout has been completed.` }),
    /* @__PURE__ */ s.jsx(k, { kind: "primary", onClick: c, children: "Done" })
  ] }) });
}
const F = ({ balance: e }) => /* @__PURE__ */ s.jsxs("div", { className: "ks-bal", children: [
  /* @__PURE__ */ s.jsx("small", { children: "Goal Wallet" }),
  /* @__PURE__ */ s.jsxs("b", { children: [
    "NGN ",
    t(e),
    ".00"
  ] }),
  /* @__PURE__ */ s.jsxs("svg", { className: "ks-bal__sw", viewBox: "0 0 200 80", "aria-hidden": "true", children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "150", cy: "90", r: "70", fill: "#fff", opacity: ".09" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "190", cy: "40", r: "60", fill: "#fff", opacity: ".07" })
  ] })
] });
function J({ balance: e, txns: a, onOpen: i, empty: n }) {
  const l = [...new Set(a.map((r) => r.month))];
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(u, {}),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-top", children: [
      /* @__PURE__ */ s.jsx(f, {}),
      /* @__PURE__ */ s.jsx("span", { className: "ks-ttl", children: "Goal Transactions" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-scroll ks-pad", style: { top: 118, bottom: 0 }, children: [
      /* @__PURE__ */ s.jsx(F, { balance: e }),
      n ? /* @__PURE__ */ s.jsxs("div", { className: "ks-empty", children: [
        /* @__PURE__ */ s.jsxs("svg", { width: "40", height: "44", viewBox: "0 0 40 44", "aria-hidden": "true", children: [
          /* @__PURE__ */ s.jsx("path", { d: "M7 3h26v38l-4-3-4 3-5-3-5 3-4-3-4 3z", fill: "none", stroke: "#aaa", strokeWidth: "2.4", strokeLinejoin: "round" }),
          /* @__PURE__ */ s.jsx("path", { d: "M13 14h14M13 21h14M13 28h9", stroke: "#aaa", strokeWidth: "2.4", strokeLinecap: "round" })
        ] }),
        /* @__PURE__ */ s.jsx("b", { children: "No wallet transactions" }),
        /* @__PURE__ */ s.jsx("span", { children: "Money added and withdrawals will appear here." })
      ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("h6", { className: "ks-th", children: "Transaction History" }),
        l.map((r) => /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("p", { className: "ks-cap ks-mo", children: r }),
          /* @__PURE__ */ s.jsx("ul", { className: "ks-tx", children: a.filter((c) => c.month === r).map((c) => /* @__PURE__ */ s.jsx("li", { children: /* @__PURE__ */ s.jsxs("button", { type: "button", className: "ks-t", "data-t": c.id, onClick: () => i(c.id), children: [
            /* @__PURE__ */ s.jsx("span", { className: "ks-trow", children: /* @__PURE__ */ s.jsx("span", { className: "ks-tt", children: c.title }) }),
            /* @__PURE__ */ s.jsxs("span", { className: "ks-trow", children: [
              /* @__PURE__ */ s.jsx("small", { children: c.stamp }),
              /* @__PURE__ */ s.jsxs("span", { className: "ks-ta", children: [
                c.sign === "-" ? "- " : "",
                "NGN ",
                t(c.amount)
              ] })
            ] })
          ] }) }, c.id)) })
        ] }, r))
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(N, {})
  ] });
}
function K({ t: e, copied: a, onCopy: i, onClose: n }) {
  return /* @__PURE__ */ s.jsx(y, { onClose: n, label: e.label, children: /* @__PURE__ */ s.jsxs("div", { className: "ks-rec", children: [
    /* @__PURE__ */ s.jsx("span", { className: "ks-pillbig", children: e.label }),
    /* @__PURE__ */ s.jsxs("dl", { className: "ks-kv ks-kv--lg", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Amount:" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          e.sign === "-" ? "- " : "",
          "NGN ",
          t(e.amount)
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Reference Code:" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          e.ref,
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "ks-copy", onClick: i, "aria-label": a ? "Copied" : "Copy reference code", children: a ? "✓" : /* @__PURE__ */ s.jsxs("svg", { width: "14", height: "14", viewBox: "0 0 14 14", children: [
            /* @__PURE__ */ s.jsx("rect", { x: "4", y: "4", width: "8", height: "8", rx: "1.6", fill: "currentColor" }),
            /* @__PURE__ */ s.jsx("path", { d: "M9.5 2.2H3.6a1.4 1.4 0 0 0-1.4 1.4v5.9", fill: "none", stroke: "currentColor", strokeWidth: "1.4" })
          ] }) })
        ] })
      ] }),
      e.account && /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Account:" }),
        /* @__PURE__ */ s.jsx("dd", { children: e.account })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Date:" }),
        /* @__PURE__ */ s.jsx("dd", { children: e.date })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Time:" }),
        /* @__PURE__ */ s.jsx("dd", { children: e.time })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Status:" }),
        /* @__PURE__ */ s.jsx("dd", { className: e.status === "Failed" ? "is-bad" : "is-good", children: e.status })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(k, { kind: "primary", onClick: n, children: "Share Receipt" })
  ] }) });
}
const w = () => /* @__PURE__ */ s.jsx("svg", { width: "18", height: "18", viewBox: "0 0 18 18", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("path", { d: "M7 3.5 12.5 9 7 14.5", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) }), W = ({ on: e, onClick: a, label: i }) => /* @__PURE__ */ s.jsx("button", { type: "button", role: "switch", "aria-checked": e, "aria-label": i, onClick: a, className: "ks-tg" + (e ? " on" : ""), children: /* @__PURE__ */ s.jsx("i", {}) });
function Q({ members: e, onBell: a, toast: i }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "ks-hero", children: [
      /* @__PURE__ */ s.jsx(u, { light: !0 }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-herotop", children: [
        /* @__PURE__ */ s.jsx(f, { light: !0 }),
        /* @__PURE__ */ s.jsxs("span", { className: "ks-ctr2", children: [
          /* @__PURE__ */ s.jsx("small", { children: "The Girls" }),
          /* @__PURE__ */ s.jsx("b", { children: "Group Holiday" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-stats", children: [
        /* @__PURE__ */ s.jsxs("span", { children: [
          /* @__PURE__ */ s.jsx("small", { children: "Total Goal" }),
          /* @__PURE__ */ s.jsx("b", { children: "NGN 5,000,000" }),
          /* @__PURE__ */ s.jsx("em", { children: "NGN 2,500,000 left" }),
          /* @__PURE__ */ s.jsx(C, { pct: 0 })
        ] }),
        /* @__PURE__ */ s.jsx("i", { className: "ks-vr" }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          /* @__PURE__ */ s.jsx("small", { children: "Your Contribution" }),
          /* @__PURE__ */ s.jsx("b", { children: "NGN 2,500,000" }),
          /* @__PURE__ */ s.jsx("em", { children: "NGN 2,500,000 left" }),
          /* @__PURE__ */ s.jsx(C, { pct: 0 })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-heroBtns", children: [
        /* @__PURE__ */ s.jsx("span", { className: "ks-hb", children: "View breakdown" }),
        /* @__PURE__ */ s.jsx("span", { className: "ks-hb is-w", children: "Add to goal" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-tabs2", children: [
      /* @__PURE__ */ s.jsx("span", { children: "Activity" }),
      /* @__PURE__ */ s.jsx("span", { className: "on", children: "About" }),
      /* @__PURE__ */ s.jsx("i", { className: "ks-uline", style: { left: 271 } })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-scroll ks-pad ks-about", style: { top: 414, bottom: 0 }, children: [
      /* @__PURE__ */ s.jsx("p", { className: "ks-desc", children: "Contributing for our trip to Barbados" }),
      /* @__PURE__ */ s.jsx("i", { className: "ks-rule" }),
      /* @__PURE__ */ s.jsxs("p", { className: "ks-info2", children: [
        /* @__PURE__ */ s.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 18 18", "aria-hidden": "true", children: [
          /* @__PURE__ */ s.jsx("rect", { x: "2.5", y: "3.5", width: "13", height: "12", rx: "2.4", fill: "#13002e" }),
          /* @__PURE__ */ s.jsx("path", { d: "M2.5 7.5h13", stroke: "#f4f4f4", strokeWidth: "1.4" })
        ] }),
        "Created 4 Jul 2025 by ",
        /* @__PURE__ */ s.jsx("span", { className: "ks-hdl", children: "@bankybabyy" })
      ] }),
      /* @__PURE__ */ s.jsxs("p", { className: "ks-info2", children: [
        /* @__PURE__ */ s.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 18 18", "aria-hidden": "true", children: [
          /* @__PURE__ */ s.jsx("circle", { cx: "9", cy: "9", r: "6.6", fill: "none", stroke: "#13002e", strokeWidth: "1.5" }),
          /* @__PURE__ */ s.jsx("path", { d: "M9 5.4V9l2.4 1.5", fill: "none", stroke: "#13002e", strokeWidth: "1.5", strokeLinecap: "round" })
        ] }),
        "Deadline: 12 December 2025"
      ] }),
      /* @__PURE__ */ s.jsx("i", { className: "ks-rule" }),
      /* @__PURE__ */ s.jsx("small", { className: "ks-tcl", children: "Total Contribution" }),
      /* @__PURE__ */ s.jsx("p", { className: "ks-tc", children: "NGN 5,000,000" }),
      /* @__PURE__ */ s.jsx("i", { className: "ks-rule" }),
      /* @__PURE__ */ s.jsx("h6", { className: "ks-mh", children: "Members" }),
      /* @__PURE__ */ s.jsx("ul", { className: "ks-mlist", children: e.map((n) => /* @__PURE__ */ s.jsxs("li", { children: [
        /* @__PURE__ */ s.jsxs("span", { className: "ks-avw", children: [
          /* @__PURE__ */ s.jsx(p, { who: n.av, name: n.name, size: 44 }),
          /* @__PURE__ */ s.jsx("i", { className: "ks-lt " + n.role.toLowerCase(), children: n.role })
        ] }),
        /* @__PURE__ */ s.jsxs("span", { className: "ks-grow", children: [
          /* @__PURE__ */ s.jsxs("span", { className: "ks-row", style: { gap: 8 }, children: [
            /* @__PURE__ */ s.jsx("b", { children: n.name }),
            n.admin && /* @__PURE__ */ s.jsx("i", { className: "ks-admin", children: "ADMIN" })
          ] }),
          /* @__PURE__ */ s.jsx("small", { className: "ks-hd2", children: n.handle }),
          n.owes && /* @__PURE__ */ s.jsxs("em", { className: "ks-owes", children: [
            "Owes NGN ",
            t(n.owes),
            ".00"
          ] })
        ] }),
        n.owes && /* @__PURE__ */ s.jsx("button", { type: "button", className: "ks-bell", "data-bell": !0, onClick: a, "aria-label": `Nudge ${n.name}`, children: /* @__PURE__ */ s.jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("path", { d: "M10 3a4.5 4.5 0 0 0-4.5 4.5c0 3-1.3 4.4-1.8 5h12.6c-.5-.6-1.8-2-1.8-5A4.5 4.5 0 0 0 10 3zM8.4 15.6a1.7 1.7 0 0 0 3.2 0", fill: "none", stroke: "#555", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }) })
      ] }, n.handle)) })
    ] }),
    /* @__PURE__ */ s.jsx(S, { children: i && /* @__PURE__ */ s.jsx(v.div, { className: "ks-toast", role: "status", initial: { y: -80, opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: -80, opacity: 0 }, transition: L, children: i }, "toast") }),
    /* @__PURE__ */ s.jsx(N, {})
  ] });
}
function X({ name: e, again: a, setAgain: i, onNudge: n, onCancel: l }) {
  return /* @__PURE__ */ s.jsx(y, { onClose: l, label: "Nudge a member", children: /* @__PURE__ */ s.jsxs("div", { className: "ks-nud", children: [
    /* @__PURE__ */ s.jsx(G, { onClick: l }),
    /* @__PURE__ */ s.jsx("h5", { className: "ks-h3", children: "You are about to nudge a member" }),
    /* @__PURE__ */ s.jsx("p", { className: "ks-p", children: "When you nudge a member of your goal, they are reminded to make payment towards the goal" }),
    /* @__PURE__ */ s.jsxs("button", { type: "button", className: "ks-chk", role: "checkbox", "aria-checked": a, onClick: () => i(!a), children: [
      /* @__PURE__ */ s.jsx("i", { className: a ? "on" : "", children: a && /* @__PURE__ */ s.jsx("svg", { width: "12", height: "12", viewBox: "0 0 12 12", children: /* @__PURE__ */ s.jsx("path", { d: "m2.5 6.3 2.4 2.4 4.6-5", fill: "none", stroke: "#fff", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
      "Got it, don’t show this again"
    ] }),
    /* @__PURE__ */ s.jsx(k, { kind: "primary", onClick: n, "data-nudge": !0, children: "Nudge" }),
    /* @__PURE__ */ s.jsx(k, { kind: "outline", onClick: l, children: "Cancel" })
  ] }) });
}
function Z({ nudge: e, onNudge: a, bio: i, onBio: n, onInvite: l }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(u, {}),
    /* @__PURE__ */ s.jsx("h5", { className: "ks-stt", children: "Settings" }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-scroll", style: { top: 118, bottom: 96, padding: "6px 16px 24px" }, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "ks-set ks-prof", children: [
        /* @__PURE__ */ s.jsx(p, { who: "you", size: 64 }),
        /* @__PURE__ */ s.jsxs("span", { className: "ks-grow", children: [
          /* @__PURE__ */ s.jsx("b", { children: "Adebanke Johnson" }),
          /* @__PURE__ */ s.jsx("small", { children: "@bankybabyy" })
        ] }),
        /* @__PURE__ */ s.jsx(w, {})
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-set", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "ks-srow", children: [
          /* @__PURE__ */ s.jsx("span", { children: "Change password" }),
          /* @__PURE__ */ s.jsx(w, {})
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "ks-srow", children: [
          /* @__PURE__ */ s.jsx("span", { children: "Change Transaction PIN" }),
          /* @__PURE__ */ s.jsx(w, {})
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "ks-srow", children: [
          /* @__PURE__ */ s.jsx("span", { children: "Biometric Login" }),
          /* @__PURE__ */ s.jsx(W, { on: i, onClick: n, label: "Biometric login" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-set", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "ks-srow", children: [
          /* @__PURE__ */ s.jsx("span", { children: "Notifications" }),
          /* @__PURE__ */ s.jsx(w, {})
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "ks-srow", "data-nudge-row": !0, children: [
          /* @__PURE__ */ s.jsx("span", { children: "Show nudge reminders" }),
          /* @__PURE__ */ s.jsx(W, { on: e, onClick: a, label: "Show nudge reminders" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-set", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "ks-srow ks-srow--b", "data-invite": !0, onClick: l, children: /* @__PURE__ */ s.jsx("span", { children: "Invite & Earn" }) }),
        /* @__PURE__ */ s.jsx("div", { className: "ks-srow", children: /* @__PURE__ */ s.jsx("span", { children: "Terms of Service" }) }),
        /* @__PURE__ */ s.jsx("div", { className: "ks-srow", children: /* @__PURE__ */ s.jsx("span", { children: "Privacy Policy" }) })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("nav", { className: "ks-nav", "aria-hidden": "true", children: [["Home", "M4 11 12 4l8 7v9H4z"], ["Wallet", "M4 7h14a2 2 0 0 1 2 2v9H6a2 2 0 0 1-2-2z"], null, ["Activity", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"], ["Settings", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"]].map((r, c) => r ? /* @__PURE__ */ s.jsxs("span", { className: r[0] === "Settings" ? "on" : "", children: [
      /* @__PURE__ */ s.jsx("svg", { width: "26", height: "26", viewBox: "0 0 24 24", children: /* @__PURE__ */ s.jsx("path", { d: r[1], fill: r[0] === "Settings" ? "#9e2057" : "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ s.jsx("small", { children: r[0] })
    ] }, c) : /* @__PURE__ */ s.jsx("span", { className: "plus", children: /* @__PURE__ */ s.jsx("i", { children: /* @__PURE__ */ s.jsxs("svg", { width: "22", height: "22", viewBox: "0 0 22 22", children: [
      /* @__PURE__ */ s.jsx("circle", { cx: "11", cy: "11", r: "8", fill: "none", stroke: "#fff", strokeWidth: "1.6" }),
      /* @__PURE__ */ s.jsx("path", { d: "M11 7.5v7M7.5 11h7", stroke: "#fff", strokeWidth: "1.6", strokeLinecap: "round" })
    ] }) }) }, c)) }),
    /* @__PURE__ */ s.jsx(N, {})
  ] });
}
function U({ earnings: e, rows: a, onRow: i, copied: n, onCopy: l }) {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(u, {}),
    /* @__PURE__ */ s.jsx("div", { className: "ks-top", children: /* @__PURE__ */ s.jsx(f, {}) }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-scroll ks-pad", style: { top: 118, bottom: 0 }, children: [
      /* @__PURE__ */ s.jsx("h5", { className: "ks-h", children: "Earn NGN 2,000 for every friend you refer" }),
      /* @__PURE__ */ s.jsx("p", { className: "ks-sub", children: "Share kova with your friends and earn ₦2,000 when they join and make their first contribution." }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-earn", children: [
        /* @__PURE__ */ s.jsx("small", { children: "Referral Earnings" }),
        /* @__PURE__ */ s.jsxs("b", { children: [
          "NGN ",
          /* @__PURE__ */ s.jsx(R, { n: e }),
          ".00"
        ] }),
        /* @__PURE__ */ s.jsxs("svg", { className: "ks-bal__sw", viewBox: "0 0 200 80", "aria-hidden": "true", children: [
          /* @__PURE__ */ s.jsx("circle", { cx: "150", cy: "90", r: "70", fill: "#fff", opacity: ".1" }),
          /* @__PURE__ */ s.jsx("circle", { cx: "190", cy: "40", r: "60", fill: "#fff", opacity: ".07" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-code", children: [
        /* @__PURE__ */ s.jsx("span", { children: "bankybabyy" }),
        /* @__PURE__ */ s.jsx("i", {}),
        /* @__PURE__ */ s.jsx("button", { type: "button", "data-copy": !0, onClick: l, "aria-label": n ? "Copied" : "Copy invite code", children: n ? /* @__PURE__ */ s.jsx("svg", { width: "22", height: "22", viewBox: "0 0 22 22", children: /* @__PURE__ */ s.jsx("path", { d: "m5 11.5 4 4 8-9", fill: "none", stroke: "#2f7a4a", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }) : /* @__PURE__ */ s.jsxs("svg", { width: "24", height: "24", viewBox: "0 0 24 24", children: [
          /* @__PURE__ */ s.jsx("rect", { x: "8", y: "8", width: "11", height: "11", rx: "2.4", fill: "none", stroke: "#444", strokeWidth: "1.6" }),
          /* @__PURE__ */ s.jsx("path", { d: "M16 5.5H7.5A2 2 0 0 0 5.5 7.5V16", fill: "none", stroke: "#444", strokeWidth: "1.6" })
        ] }) })
      ] }),
      /* @__PURE__ */ s.jsx(k, { kind: "primary", style: { marginTop: 10 }, children: "Share & Earn" }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-how", children: [
        /* @__PURE__ */ s.jsx("b", { children: "How it works" }),
        ["Share your invite link or code with friends.", "They sign up on Kova using your link.", "They make their first contribution of up to NGN 10,000 to any goal.", "You instantly earn NGN 2,000."].map((r, c) => /* @__PURE__ */ s.jsxs("p", { children: [
          /* @__PURE__ */ s.jsx("i", { children: c + 1 }),
          r
        ] }, c))
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-how ks-ra", children: [
        /* @__PURE__ */ s.jsx("b", { children: "Referral Activity" }),
        /* @__PURE__ */ s.jsx("ul", { children: a.map((r) => /* @__PURE__ */ s.jsx("li", { children: /* @__PURE__ */ s.jsxs("button", { type: "button", className: "ks-rrow", "data-ref": r.id, onClick: () => i(r.id), children: [
          /* @__PURE__ */ s.jsx(p, { who: r.av, name: r.name, size: 44 }),
          /* @__PURE__ */ s.jsxs("span", { className: "ks-grow", children: [
            /* @__PURE__ */ s.jsx("b", { children: r.name }),
            /* @__PURE__ */ s.jsx("small", { className: r.done ? "ok" : "", children: r.done ? "Reward earned" : "Waiting for contribution" })
          ] }),
          /* @__PURE__ */ s.jsx("span", { className: "ks-ramt" + (r.done ? " ok" : ""), children: r.done ? "+ NGN 2000" : "NGN 0" })
        ] }) }, r.id)) })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(N, {})
  ] });
}
function R({ n: e }) {
  return /* @__PURE__ */ s.jsx(s.Fragment, { children: t(e) });
}
function ss({ row: e, reminded: a, onRemind: i, onClose: n }) {
  const l = [["Joined kova with your code", "Completed", "ok"], ["Makes their first contribution", e.done ? "Completed" : "Pending", e.done ? "ok" : "pend"], ["You earned NGN 2,000", e.done ? "Completed" : "Locked", e.done ? "ok" : "lock"]];
  return /* @__PURE__ */ s.jsx(y, { onClose: n, label: "Referral progress", flush: !0, children: /* @__PURE__ */ s.jsxs("div", { className: "ks-ref", children: [
    /* @__PURE__ */ s.jsx("i", { className: "ks-grab", "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-row ks-refh", children: [
      /* @__PURE__ */ s.jsx(p, { who: e.av, name: e.name, size: 40 }),
      /* @__PURE__ */ s.jsxs("span", { className: "ks-grow", children: [
        /* @__PURE__ */ s.jsx("b", { children: e.name }),
        /* @__PURE__ */ s.jsx("small", { children: e.done ? "Reward earned" : "Waiting for contribution" })
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "ks-ramt lg" + (e.done ? " ok" : ""), children: e.done ? "+ NGN 2000" : "NGN 0" })
    ] }),
    /* @__PURE__ */ s.jsx("ol", { className: "ks-tl", children: l.map(([r, c, j], d) => /* @__PURE__ */ s.jsxs("li", { className: "s-" + j, children: [
      /* @__PURE__ */ s.jsx("i", { children: j === "ok" && /* @__PURE__ */ s.jsx("svg", { width: "12", height: "12", viewBox: "0 0 12 12", children: /* @__PURE__ */ s.jsx("path", { d: "m2.6 6.3 2.4 2.4 4.4-5", fill: "none", stroke: "#fff", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx("b", { children: r }),
        /* @__PURE__ */ s.jsx("small", { className: j, children: c })
      ] })
    ] }, r)) }),
    !e.done && /* @__PURE__ */ s.jsx(k, { kind: "primary", onClick: i, "data-remind": !0, children: a ? "Reminder sent" : "Send Reminder" })
  ] }) });
}
const P = () => /* @__PURE__ */ s.jsxs("svg", { width: "26", height: "26", viewBox: "0 0 26 26", "aria-hidden": "true", children: [
  /* @__PURE__ */ s.jsx("rect", { x: "3", y: "4", width: "20", height: "18", rx: "3", fill: "#fff" }),
  /* @__PURE__ */ s.jsx("rect", { x: "3", y: "4", width: "7", height: "18", rx: "3", fill: "#0a8a4a" }),
  /* @__PURE__ */ s.jsx("rect", { x: "16", y: "4", width: "7", height: "18", rx: "3", fill: "#0a8a4a" })
] });
function es({ mode: e, amount: a, onPill: i, onType: n, remaining: l, pills: r, ready: c, onContinue: j }) {
  const d = e === "request";
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx(u, {}),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-top", children: [
      /* @__PURE__ */ s.jsx(f, {}),
      d && /* @__PURE__ */ s.jsx("span", { className: "ks-link", children: "Cancel" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "ks-scroll ks-pad", style: { top: 118, bottom: 92 }, children: [
      /* @__PURE__ */ s.jsx("h5", { className: "ks-h", children: d ? "How much do you need help with?" : "Make payment towards goal" }),
      !d && /* @__PURE__ */ s.jsx("p", { className: "ks-sub", children: "You’re about to make a contribution toward this goal. How much would you like to add from your total contribution?" }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-rem", children: [
        /* @__PURE__ */ s.jsx("small", { children: "Your remaining contribution:" }),
        /* @__PURE__ */ s.jsxs("b", { children: [
          "NGN ",
          t(l)
        ] })
      ] }),
      /* @__PURE__ */ s.jsx("small", { className: "ks-al", children: d ? "Amount" : "Contribution amount" }),
      /* @__PURE__ */ s.jsxs("div", { className: "ks-amt", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "ks-cur", children: [
          /* @__PURE__ */ s.jsx(P, {}),
          "NGN"
        ] }),
        /* @__PURE__ */ s.jsxs("label", { className: "ks-field", children: [
          /* @__PURE__ */ s.jsx("span", { className: "sr", children: "Amount in naira" }),
          /* @__PURE__ */ s.jsx("input", { "data-amt": !0, inputMode: "numeric", placeholder: "e.g., 200,000", value: a ? t(a) : "", onChange: (m) => n(Number(m.target.value.replace(/[^\d]/g, ""))) })
        ] })
      ] }),
      d && /* @__PURE__ */ s.jsx("p", { className: "ks-cap", style: { margin: "10px 0 0 !important", color: "var(--mut)", fontSize: 14 }, children: "You can request all or part of your remaining obligation." }),
      /* @__PURE__ */ s.jsx("div", { className: "ks-pills", children: r.map((m) => /* @__PURE__ */ s.jsxs("button", { type: "button", "data-pill": m, className: "ks-pill2" + (a === m ? " on" : ""), onClick: () => i(m), children: [
        "NGN ",
        t(m)
      ] }, m)) })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "ks-foot", children: /* @__PURE__ */ s.jsx(k, { kind: c ? "primary" : "off", disabled: !c, onClick: j, "data-continue": !0, children: "Continue" }) }),
    /* @__PURE__ */ s.jsx(N, {})
  ] });
}
export {
  Q as A,
  _ as B,
  V as E,
  q as H,
  U as I,
  $ as M,
  D as N,
  es as P,
  ss as R,
  I as S,
  J as W,
  Z as a,
  X as b,
  O as c,
  K as d
};
