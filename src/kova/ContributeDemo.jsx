import { useCallback, useRef, useState } from "react";
import { fmt } from "./money";
import { Phone, Reset, Stage, dpos, useAutoplay } from "./ui";
import { PaymentScreen } from "./screens";

const PAY = { remaining: 2500000, pills: [5000, 10000, 25000, 50000, 100000] };
const ASK = { remaining: 50000, pills: [10000, 25000, 50000] };

export default function ContributeDemo() {
  const host = useRef(null);
  const [mode, setMode] = useState("pay");
  const [amount, setAmount] = useState(0);
  const [hint, setHint] = useState("");
  const [touch, setTouch] = useState({ x: 200, y: 600, down: false, show: false });
  const cfg = mode === "pay" ? PAY : ASK;
  const ready = amount > 0 && amount <= cfg.remaining;

  const script = useCallback(async (c) => {
    const tap = async (sel, act) => {
      const p = dpos(host.current, sel);
      if (p) setTouch({ ...p, down: false, show: true });
      await c.wait(800);
      setTouch((t) => ({ ...t, down: true })); await c.wait(150);
      setTouch((t) => ({ ...t, down: false })); act && act(); await c.wait(550);
    };
    setMode("pay"); setAmount(0); setHint("Most payments are a tap, not typing"); setTouch({ x: 330, y: 700, down: false, show: false });
    await c.wait(1600);
    await tap('[data-pill="25000"]', () => setAmount(25000));
    setHint("The amount fills in, and Continue wakes up");
    await c.wait(1700);
    await tap('[data-pill="100000"]', () => setAmount(100000));
    await c.wait(1300);
    setHint("Or type your own amount");
    setTouch((t) => ({ ...t, show: false }));
    for (const v of [1, 12, 125, 1250, 12500, 125000, 1250000]) { setAmount(v); await c.wait(190); }
    await c.wait(2400);
    setMode("ask"); setAmount(0); setHint("Can’t pay right now? Ask someone to cover part of it");
    await c.wait(2000);
    await tap('[data-pill="25000"]', () => setAmount(25000));
    await c.wait(2600);
  }, []);
  const ap = useAutoplay(script, host);
  const pick = (m) => { ap.takeOver(); setMode(m); setAmount(0); setHint(""); };

  return (
    <div className="kd">
      <Stage hint={hint || (ap.supported ? "" : "Tap an amount")} auto={ap.supported ? ap : null} caption="Contributing in fewer steps">
        <div ref={host} onPointerDownCapture={ap.takeOver}>
          <Phone label="Kova: make a payment towards a goal" touch={touch}>
            <PaymentScreen mode={mode} amount={amount} remaining={cfg.remaining} pills={cfg.pills} ready={ready}
              onPill={(p) => { ap.takeOver(); setAmount(p); }} onType={(v) => { ap.takeOver(); setAmount(v); }} onContinue={() => {}} />
          </Phone>
        </div>
      </Stage>
      <div className="kd__side">
        <h4>Pay it, or ask for help</h4>
        <p>Your remaining contribution sits above the field, with the amounts people pay most underneath. Pick one and Continue turns on. Typing still works.</p>
        <div className="kd__row" role="radiogroup" aria-label="What do you want to do?">
          {[["pay", "Pay my share"], ["ask", "Ask someone to pay for me"]].map(([k, l]) => (
            <button key={k} type="button" role="radio" aria-checked={mode === k} className="kd__btn" onClick={() => pick(k)}>{l}</button>
          ))}
          <Reset onClick={() => { ap.takeOver(); setAmount(0); }} />
        </div>
        <dl className="kd__stat">
          <div><dt>Remaining to pay</dt><dd>{fmt(cfg.remaining)}</dd></div>
          <div><dt>{mode === "pay" ? "You’re paying" : "You’re asking for"}</dt><dd>{fmt(amount)}</dd></div>
        </dl>
        <p className="kd__note">{mode === "pay" ? "You can pay all or part of what you still owe." : "You can request all or part of your remaining obligation. The payment counts toward your share, and the other person’s own obligation stays unchanged."} Demo only. Nothing is charged.</p>
      </div>
    </div>
  );
}
