import { useCallback, useRef, useState } from "react";
import { equalShares, fmt, settle } from "./money";
import { Num, Phone, Reset, Stage, useAutoplay } from "./ui";
import { BreakdownSheet, NotificationsScreen, Sheets } from "./screens";

// Demo numbers, built so every figure follows from the rules: a ₦5,000,000 goal that starts with 3 members, so the
// member below has paid a full ₦1,666,667 share. Two more join and the goal total stays the same.
const TOTAL0 = 5000000;
const BEFORE = 3;
const PAID = equalShares(TOTAL0, BEFORE)[0];
const START = { total: TOTAL0, count: 5, completed: false };
const NOTIFS = [{ id: "update", title: "Contribution Updated", text: "The Group Holiday target was updated. You’ve exceeded it, so your contribution is complete. Your refund goes to your kova wallet once the payout is completed.", time: "now" }];

export default function TargetDemo() {
  const host = useRef(null);
  const [s, setS] = useState(START);
  const [hint, setHint] = useState("");
  const before = equalShares(TOTAL0, BEFORE)[0];
  const after = equalShares(s.total, s.count)[0];
  const r = settle([after], [PAID])[0];

  const script = useCallback(async (c) => {
    setS(START); setHint("Two people joined. The goal total stayed the same");
    await c.wait(2800);
    for (const n of [4, 3]) { setS((x) => ({ ...x, count: n })); setHint(n === 4 ? "With one fewer member, the share goes up and the refund shrinks" : "Back to three: your share equals what you paid, so no refund"); await c.wait(2300); }
    setS((x) => ({ ...x, count: 6 })); setHint("With six members, your refund grows");
    await c.wait(2600);
    setS((x) => ({ ...x, count: 5, completed: true })); setHint("Once the payout completes, the refund lands in your wallet");
    await c.wait(3200);
  }, []);
  const ap = useAutoplay(script, host);
  const set = (p) => { ap.takeOver(); setS((x) => ({ ...x, ...p, completed: false })); setHint(""); };

  return (
    <div className="kd kd--rev">
      <div className="kd__side">
        <h4>Change the target</h4>
        <p>Group Holiday started as ₦5,000,000 shared by 3 people, and you have paid your full share. Change the goal total or the number of members and see what it does to you.</p>
        <label className="kd__label" htmlFor="kv-total">Goal total: <b style={{ color: "var(--ink)" }}>{fmt(s.total)}</b></label>
        <input id="kv-total" className="kd__range" type="range" min={3000000} max={6000000} step={250000} value={s.total} onChange={(e) => set({ total: +e.target.value })} />
        <label className="kd__label" htmlFor="kv-count">Members: <b style={{ color: "var(--ink)" }}>{s.count}</b></label>
        <input id="kv-count" className="kd__range" type="range" min={2} max={8} step={1} value={s.count} onChange={(e) => set({ count: +e.target.value })} />
        <dl className="kd__stat">
          <div><dt>Your share before</dt><dd>{fmt(before)}</dd></div>
          <div><dt>Your share now</dt><dd><Num value={after} /></dd></div>
          <div><dt>{r.owes > 0 ? "You now owe" : "Refund"}</dt><dd><Num value={r.owes > 0 ? r.owes : r.refund} /></dd></div>
        </dl>
        <p className="kd__note" aria-live="polite">
          {r.refund > 0 ? `You paid ${fmt(PAID)} and your share is now ${fmt(after)}, so ${fmt(r.refund)} comes back to you. It’s credited to your Kova wallet once the payout has been completed, not before.`
            : r.owes > 0 ? `Your share rose to ${fmt(after)}, so you owe ${fmt(r.owes)} more. Nothing is refunded.`
            : "Your share is unchanged, so there’s nothing to refund or pay."}
        </p>
        <div className="kd__row">
          <button type="button" className="kd__btn" aria-pressed={s.completed} disabled={r.refund === 0} onClick={() => { ap.takeOver(); setS((x) => ({ ...x, completed: !x.completed })); }}>{s.completed ? "Payout completed" : "Complete the payout"}</button>
          <Reset onClick={() => { ap.takeOver(); setS(START); setHint(""); }} />
        </div>
        <p className="kd__note">Demo figures, chosen so the arithmetic is exact. Shares are whole naira, and any leftover naira goes to the first members so totals always add up.</p>
      </div>
      <Stage tone="ember" hint={hint || (ap.supported ? "" : "Move the sliders")} auto={ap.supported ? ap : null} caption="When the numbers change">
        <div ref={host} onPointerDownCapture={ap.takeOver}>
          <Phone label="Kova: you've completed your contribution">
            <NotificationsScreen items={NOTIFS} onOpen={() => {}} />
            <Sheets><BreakdownSheet key="b" before={before} after={after} paid={PAID} refund={r.refund} owes={r.owes} completed={s.completed} onDone={() => {}} /></Sheets>
          </Phone>
        </div>
      </Stage>
    </div>
  );
}
