import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { SPRING_CLOSE, SPRING_OPEN } from "./ui";

// One surface that moves between a card and a dialog, both ways. The timing follows the principles in Dahnizzy's
// card-to-dialog write-up: a 0.32s spring (a hint of bounce opening, none closing), the card's words fade out in 100ms,
// the contents fade in from a blur once the surface is most of the way grown, and the close can interrupt the open.
const ITEMS = [
  { id: "split", n: "1", t: "Splitting a bill your way", bad: "Real groups aren’t even, so the maths ends up in a chat.", did: "Custom shares by amount or percentage, with a live preview.", href: "#split-title",
    more: "A share set by hand stays fixed while everyone else recalculates around it, and nobody can be left under ₦1,000. Adding a member to a goal that already has money in it either shrinks everyone’s share or grows the goal, and the sheet shows who is refunded before anything is applied." },
  { id: "approve", n: "2", t: "A group decides before money moves", bad: "A payout can’t be undone, and shouldn’t hang on one person.", did: "Every deciding contributor approves. One rejection stops it.", href: "#approvals-title",
    more: "Everyone sees the same progress, “3/5 received”, and the approval sheet shows exactly where the money is going. A stopped payout is never shown as processed." },
  { id: "change", n: "3", t: "When the numbers change", bad: "Someone may have paid more than their new share.", did: "A side-by-side breakdown, the refund, and when it lands.", href: "#changes-title",
    more: "The refund is credited to the wallet once the payout has been completed, and the screen says so, because a refund people expect now and receive later costs trust." },
  { id: "notify", n: "4", t: "Notifications that explain themselves", bad: "A vague message sends people into the app to investigate.", did: "What happened, what to do, and the numbers one tap away.", href: "#notifications-title",
    more: "The list gives the headline. A tap opens the breakdown for a changed contribution, or a receipt for a wallet transaction, including a failed withdrawal." },
  { id: "people", n: "5", t: "Getting people to contribute", bad: "People forget, stall on amounts, or can’t pay yet.", did: "Quick amounts, ask a friend to pay, nudges, invite and earn.", href: "#people-title",
    more: "Most payments are a tap on a common amount. A member who can’t pay can ask someone else to cover part of it. Admins can nudge, and every member can switch nudge reminders off." },
];

/* A small piece of the real Kova interface for each problem, so the row shows what it is about. */
function Frag({ id }) {
  const f = {
    split: (
      <>
        <div className="kf-r"><span className="kf-av">Y</span><b>You</b><span className="kf-chip kf-chip--m">Manual Split</span><em>₦150,000</em></div>
        <div className="kf-r"><span className="kf-av kf-av--b">S</span><b>Samuel</b><span className="kf-chip">Kova Split</span><em>₦75,000</em></div>
      </>
    ),
    approve: (
      <>
        <div className="kf-r kf-r--t"><span>Approval Progress</span><b>3/5 received.</b></div>
        <div className="kf-bar"><i style={{ width: "60%" }} /></div>
        <div className="kf-dots">{[1, 1, 1, 0, 0].map((v, k) => <i key={k} className={v ? "on" : ""} />)}</div>
      </>
    ),
    change: (
      <>
        <div className="kf-r kf-r--t"><span>Previous Target</span><b>NGN 1,666,667</b></div>
        <div className="kf-r kf-r--t"><span>New Target</span><b>NGN 1,000,000</b></div>
        <div className="kf-r"><span className="kf-chip kf-chip--ok">Refund NGN 666,667</span></div>
      </>
    ),
    notify: (
      <div className="kf-n"><i aria-hidden="true" /><span><b>Contribution Updated</b><span>You’ve exceeded the new target, so your contribution is complete.</span></span></div>
    ),
    people: (
      <>
        <div className="kf-r kf-r--t"><span>Your remaining contribution:</span><b>NGN 2,500,000</b></div>
        <div className="kf-pills"><span>NGN 5,000</span><span>NGN 25,000</span><span className="on">NGN 100,000</span></div>
      </>
    ),
  }[id];
  return <span className="kf" aria-hidden="true">{f}</span>;
}

export default function Challenges() {
  const [open, setOpen] = useState(null);
  const [closing, setClosing] = useState(false);
  const reduce = useReducedMotion();
  const trig = useRef(null);
  const closeBtn = useRef(null);
  const item = ITEMS.find((i) => i.id === open);

  const show = (id, el) => { trig.current = el; setClosing(false); setOpen(id); };
  const close = () => { setClosing(true); setOpen(null); setTimeout(() => trig.current?.focus?.(), 0); };

  useEffect(() => {
    if (!open) return;
    window.siteLenis?.stop?.();
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") { // keep focus inside the dialog
        const f = document.querySelectorAll(".kc__dialog button, .kc__dialog a");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); window.siteLenis?.start?.(); };
  }, [open]);

  const spring = reduce ? { duration: 0.15 } : closing ? SPRING_CLOSE : SPRING_OPEN;

  return (
    <LayoutGroup id="kova-challenges">
      <div className="kc" role="list" aria-label="The five problems">
        {ITEMS.map((i) => (
          <div className="kc__slot" role="listitem" key={i.id}>
            {open !== i.id && (
              <motion.button layoutId={"c-" + i.id} transition={spring} className="kc__card" style={{ borderRadius: 0 }} onClick={(e) => show(i.id, e.currentTarget)} aria-haspopup="dialog">
                <span className="kc__n" aria-hidden="true">{"0" + i.n}</span>
                <span className="kc__main"><span className="kc__t">{i.t}</span><span className="kc__s">{i.bad}</span></span>
                <span className="kc__vis"><Frag id={i.id} /><span className="kc__cap">{i.did}</span></span>
                <svg className="kc__arr" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </motion.button>
            )}
          </div>
        ))}
      </div>
      <AnimatePresence onExitComplete={() => setClosing(false)}>
        {item && (
          <>
            <motion.div className="kc__scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.32 }} onClick={close} />
            <div className="kc__wrap" onClick={(e) => e.target === e.currentTarget && close()}>
              <motion.div layoutId={"c-" + item.id} transition={spring} className="kc__dialog" style={{ borderRadius: 18 }} role="dialog" aria-modal="true" aria-label={item.t}>
                <motion.div initial={{ opacity: 0, filter: reduce ? "none" : "blur(16px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.12, delay: reduce ? 0 : 0.1 }}>
                  <button ref={closeBtn} className="kc__close" onClick={close} aria-label="Close">×</button>
                  <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.8125rem" }}>{item.n} of 5</p>
                  <h3>{item.t}</h3>
                  <dl>
                    <div><dt>What goes wrong</dt><dd>{item.bad}</dd></div>
                    <div><dt>What I designed</dt><dd>{item.did}</dd></div>
                    <div><dt>How it works</dt><dd>{item.more}</dd></div>
                  </dl>
                  <a className="kc__go" href={item.href} onClick={close}>Read this story</a>
                </motion.div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
