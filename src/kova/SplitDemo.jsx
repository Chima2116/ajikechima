import { useCallback, useMemo, useRef, useState } from "react";
import { MIN, allocate, amountFromPct, fmt, pctOf, settle, validateFixed } from "./money";
import { POOL } from "./data";
import { Num, Phone, Reset, Stage, dpos, useAutoplay } from "./ui";
import { EditSheet, MembersScreen, Sheets } from "./screens";

const START = () => ({ total: 300000, members: POOL.slice(0, 3).map((p, i) => ({ ...p, id: i, fixed: null, paid: [100000, 100000, 0][i] })), next: 3 });

export default function SplitDemo() {
  const host = useRef(null);
  const [s, setS] = useState(START);
  const [mode, setMode] = useState("split");
  const [edit, setEdit] = useState(null);
  const [unit, setUnit] = useState("amount");
  const [raw, setRaw] = useState("");
  const [hint, setHint] = useState("");
  const [live, setLive] = useState("");
  const [touch, setTouch] = useState({ x: 200, y: 600, down: false, show: false });

  const { amounts, balanced } = useMemo(() => allocate(s.total, s.members), [s]);
  const rows = settle(amounts, s.members.map((m) => m.paid));
  const refundTotal = rows.reduce((a, r) => a + r.refund, 0);
  const anyFixed = s.members.some((m) => m.fixed != null);

  const addMember = useCallback((state = s, m = mode) => {
    const n = state.members.length;
    if (n >= POOL.length) return state;
    const p = POOL[state.next % POOL.length];
    const total = m === "increase" ? state.total + Math.round(state.total / n) : state.total;
    return { ...state, total, members: [...state.members, { ...p, id: state.next, fixed: null, paid: 0 }], next: state.next + 1 };
  }, [s, mode]);

  const openEdit = (id) => {
    const i = s.members.findIndex((m) => m.id === id);
    setUnit("amount"); setRaw(String(amounts[i])); setEdit(id);
  };
  const member = s.members.find((m) => m.id === edit);
  const amount = unit === "amount" ? Math.round(Number(raw || 0)) : amountFromPct(Number(raw || 0), s.total);
  const v = member ? validateFixed(s.total, s.members, edit, amount) : { ok: false, error: "" };
  const preview = useMemo(() => {
    if (!member) return [];
    const mm = s.members.map((x) => (x.id === edit ? { ...x, fixed: v.ok ? amount : x.fixed } : x));
    const a = allocate(s.total, mm).amounts;
    return mm.map((x, i) => ({ x, a: a[i] }));
  }, [edit, raw, unit, s]);
  const save = () => { setS({ ...s, members: s.members.map((m) => (m.id === edit ? { ...m, fixed: amount } : m)) }); setEdit(null); setLive(`${member.name} set to ${fmt(amount)}.`); };
  const auto = (id) => { setS({ ...s, members: s.members.map((m) => (m.id === id ? { ...m, fixed: null } : m)) }); setEdit(null); };

  // The recording: set Cynthia's share by hand, then add someone and watch everyone recalculate.
  const script = useCallback(async (c) => {
    const tap = async (sel, act) => {
      const p = dpos(host.current, sel);
      if (p) setTouch({ ...p, down: false, show: true });
      await c.wait(750);
      setTouch((t) => ({ ...t, down: true })); await c.wait(150);
      setTouch((t) => ({ ...t, down: false })); act && act(); await c.wait(500);
    };
    setS(START()); setEdit(null); setHint("Tap a member to edit their share"); setTouch({ x: 330, y: 700, down: false, show: false });
    await c.wait(1300);
    await tap('[data-m="1"]', () => { setUnit("amount"); setRaw("100000"); setEdit(1); });
    setHint("Set Cynthia’s share, by amount or percentage");
    await c.wait(900);
    for (const t of ["1", "15", "150", "1500", "15000", "150000"]) { setRaw(t); await c.wait(170); }
    setHint("The others recalculate, live");
    await c.wait(1800);
    await tap(".ks-sheet .ks-btn--primary", () => {
      setS((x) => ({ ...x, members: x.members.map((m) => (m.id === 1 ? { ...m, fixed: 150000 } : m)) })); setEdit(null);
    });
    setTouch((t) => ({ ...t, show: false }));
    setHint("Her share is now fixed. Anyone you add recalculates around it");
    await c.wait(2200);
    setS((x) => addMember(x, "split"));
    setHint("A new member joins: shares shrink, and anyone over-funded is owed a refund");
    await c.wait(3600);
  }, [addMember]);

  const ap = useAutoplay(script, host);
  const reset = () => { ap.takeOver(); setS(START()); setMode("split"); setEdit(null); setHint(""); setLive("Demo reset."); };

  return (
    <div className="kd">
      <Stage tone="plum" hint={hint || (ap.supported ? "" : "Tap a member to edit")} auto={ap.supported ? ap : null} caption="Bill splitting">
        <div ref={host} onPointerDownCapture={ap.takeOver}>
          <Phone label="Kova: set contributions for a goal" touch={touch}>
            <MembersScreen members={s.members} amounts={amounts} total={s.total} paid={s.members.map((m) => m.paid)} refunds={rows.map((r) => r.refund)} owes={rows.map((r) => r.owes)} onEdit={openEdit} ready={balanced} />
            <Sheets>
              {member && <EditSheet key="edit" member={member} total={s.total} unit={unit} setUnit={setUnit} raw={raw} setRaw={setRaw} amount={amount} pct={pctOf(amount, s.total)} v={v} preview={preview} onSave={save} onCancel={() => setEdit(null)} onAuto={() => auto(member.id)} />}
            </Sheets>
          </Phone>
        </div>
      </Stage>

      <div className="kd__side">
        <h4>Try the split</h4>
        <p>Tap a member to set their share by amount or percentage. Everyone you haven’t set by hand recalculates equally. Two members have already paid ₦100,000, so adding people shows who is refunded and who still owes.</p>
        <div className="kd__row" role="radiogroup" aria-label="How new members are added">
          {[["split", "Split from the existing total"], ["increase", "Increase the goal amount"]].map(([k, l]) => (
            <button key={k} type="button" role="radio" aria-checked={mode === k} className="kd__btn" onClick={() => { ap.takeOver(); setMode(k); }}>{l}</button>
          ))}
        </div>
        <div className="kd__row">
          <button type="button" className="kd__btn" onClick={() => { ap.takeOver(); setS((x) => addMember(x)); setLive("Member added."); }} disabled={s.members.length >= POOL.length}>Add a member</button>
          <button type="button" className="kd__btn" onClick={() => { ap.takeOver(); setS((x) => (x.members.length > 2 ? { ...x, members: x.members.slice(0, -1) } : x)); }} disabled={s.members.length <= 2}>Remove the last</button>
          <button type="button" className="kd__btn" onClick={() => { ap.takeOver(); setS((x) => ({ ...x, members: x.members.map((m) => ({ ...m, fixed: null })) })); }} disabled={!anyFixed}>Reset all splits</button>
          <Reset onClick={reset} />
        </div>
        <dl className="kd__stat">
          <div><dt>Goal total</dt><dd><Num value={s.total} /></dd></div>
          <div><dt>Members</dt><dd>{s.members.length}</dd></div>
          <div><dt>Refunds due</dt><dd><Num value={refundTotal} /></dd></div>
        </dl>
        <p className="kd__note">{mode === "split" ? "The goal total stays the same, so every share shrinks. Anyone who has paid more than their new share is refunded the difference." : "The goal grows by one average share per new member, so existing shares don’t change and nobody is refunded."} The minimum for any member is {fmt(MIN)}.</p>
        <div className="kd__live" aria-live="polite">{live}</div>
      </div>
    </div>
  );
}
