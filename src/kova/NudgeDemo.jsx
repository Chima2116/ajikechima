import { useCallback, useRef, useState } from "react";
import { POOL } from "./data";
import { Phone, Reset, Stage, dpos, useAutoplay } from "./ui";
import { AboutScreen, NudgeSheet, SettingsScreen, Sheets } from "./screens";

const MEMBERS = [
  { name: "You", handle: "@bankybabyy", av: "you", role: "D", admin: true },
  { name: "Cynthia Fern", handle: "@cynthia.fern", av: "cynthia", role: "A", owes: 1500000 },
];

export default function NudgeDemo() {
  const host = useRef(null);
  const [view, setView] = useState("admin"); // admin | settings
  const [modal, setModal] = useState(false);
  const [again, setAgain] = useState(false);
  const [toast, setToast] = useState(null);
  const [nudgeOn, setNudgeOn] = useState(true);
  const [bio, setBio] = useState(false);
  const [hint, setHint] = useState("");
  const [touch, setTouch] = useState({ x: 200, y: 600, down: false, show: false });
  const t = useRef(0);
  const flash = (m) => { setToast(m); clearTimeout(t.current); t.current = setTimeout(() => setToast(null), 2600); };
  const send = () => { setModal(false); flash("Nudge sent to Cynthia Fern"); };

  const script = useCallback(async (c) => {
    const tap = async (sel, act) => {
      const p = dpos(host.current, sel);
      if (p) setTouch({ ...p, down: false, show: true });
      await c.wait(800);
      setTouch((x) => ({ ...x, down: true })); await c.wait(150);
      setTouch((x) => ({ ...x, down: false })); act && act(); await c.wait(550);
    };
    setView("admin"); setModal(false); setToast(null); setNudgeOn(true); setHint("Cynthia still owes. An admin can remind her"); setTouch({ x: 330, y: 700, down: false, show: false });
    await c.wait(1400);
    host.current?.querySelector(".ks-about")?.scrollTo({ top: 999, behavior: "smooth" });
    await c.wait(900);
    await tap("[data-bell]", () => setModal(true));
    setHint("A nudge is a quiet reminder, and it asks first");
    await c.wait(2200);
    await tap("[data-nudge]", () => { setModal(false); setToast("Nudge sent to Cynthia Fern"); });
    setHint("Confirmed, so you know it went");
    setTouch((x) => ({ ...x, show: false }));
    await c.wait(2800);
    setToast(null); setView("settings"); setHint("Every member can switch nudge reminders off");
    await c.wait(1900);
    await tap("[data-nudge-row] button", () => setNudgeOn(false));
    await c.wait(2400);
  }, []);
  const ap = useAutoplay(script, host);

  return (
    <div className="kd kd--rev">
      <div className="kd__side">
        <h4>Nudge, with consent on both sides</h4>
        <p>When a member still owes, an admin sees a small bell on their row. Tapping it explains what a nudge is before anything is sent, and a confirmation tells the admin it went. On the other side, every member can switch nudge reminders off in Settings.</p>
        <div className="kd__row" role="radiogroup" aria-label="Whose view?">
          {[["admin", "As the admin"], ["settings", "As a member, in Settings"]].map(([k, l]) => (
            <button key={k} type="button" role="radio" aria-checked={view === k} className="kd__btn" onClick={() => { ap.takeOver(); setView(k); setModal(false); setToast(null); }}>{l}</button>
          ))}
          <Reset onClick={() => { ap.takeOver(); setView("admin"); setModal(false); setToast(null); setNudgeOn(true); }} />
        </div>
        <p className="kd__note">Demo only. Nothing is sent.</p>
      </div>
      <Stage hint={hint || (ap.supported ? "" : "Tap the bell")} auto={ap.supported ? ap : null} caption="Nudge members">
        <div ref={host} onPointerDownCapture={ap.takeOver}>
          <Phone label="Kova: nudge a member" touch={touch}>
            {view === "admin"
              ? <AboutScreen members={MEMBERS} onBell={() => setModal(true)} toast={toast} />
              : <SettingsScreen nudge={nudgeOn} onNudge={() => { ap.takeOver(); setNudgeOn((v) => !v); }} bio={bio} onBio={() => setBio((v) => !v)} onInvite={() => {}} />}
            <Sheets>{modal && <NudgeSheet key="n" name="Cynthia Fern" again={again} setAgain={setAgain} onNudge={send} onCancel={() => setModal(false)} />}</Sheets>
          </Phone>
        </div>
      </Stage>
    </div>
  );
}
