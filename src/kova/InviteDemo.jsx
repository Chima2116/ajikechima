import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Phone, Reset, SHEET, Stage, dpos, useAutoplay } from "./ui";
import { InviteScreen, ReferralSheet, SettingsScreen, Sheets } from "./screens";

const ROWS = [
  { id: "chima", name: "@chima", av: null, done: false },
  { id: "cynthia", name: "@Cynthia", av: "cynthia", done: true },
];

export default function InviteDemo() {
  const host = useRef(null);
  const [screen, setScreen] = useState("settings");
  const [sheet, setSheet] = useState(null);
  const [reminded, setReminded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hint, setHint] = useState("");
  const [touch, setTouch] = useState({ x: 200, y: 600, down: false, show: false });
  const row = ROWS.find((r) => r.id === sheet);

  const script = useCallback(async (c) => {
    const tap = async (sel, act) => {
      const p = dpos(host.current, sel);
      if (p) setTouch({ ...p, down: false, show: true });
      await c.wait(800);
      setTouch((x) => ({ ...x, down: true })); await c.wait(150);
      setTouch((x) => ({ ...x, down: false })); act && act(); await c.wait(600);
    };
    setScreen("settings"); setSheet(null); setReminded(false); setCopied(false); setHint("Invite & Earn lives in Settings"); setTouch({ x: 330, y: 700, down: false, show: false });
    await c.wait(1800);
    await tap("[data-invite]", () => setScreen("invite"));
    setHint("₦2,000 for each friend’s first contribution");
    await c.wait(2600);
    await tap("[data-copy]", () => setCopied(true));
    setHint("One tap to copy your code");
    await c.wait(1800);
    host.current?.querySelector(".ks-scroll")?.scrollTo({ top: 999, behavior: "smooth" });
    setHint("Every invite shows where it stands");
    await c.wait(1100);
    await tap('[data-ref="chima"]', () => setSheet("chima"));
    await c.wait(2400);
    await tap("[data-remind]", () => setReminded(true));
    setHint("A friend who hasn’t paid yet gets a reminder");
    setTouch((x) => ({ ...x, show: false }));
    await c.wait(2400);
    setSheet(null); await c.wait(500);
    setSheet("cynthia"); setHint("A finished referral shows the reward earned");
    await c.wait(2800);
    setSheet(null);
    await c.wait(600);
  }, []);
  const ap = useAutoplay(script, host);
  const copy = () => { try { navigator.clipboard?.writeText("bankybabyy"); } catch (e) {} setCopied(true); setTimeout(() => setCopied(false), 1800); };

  return (
    <div className="kd">
      <Stage hint={hint || (ap.supported ? "" : "Open Invite & Earn")} auto={ap.supported ? ap : null} caption="Invite and earn">
        <div ref={host} onPointerDownCapture={ap.takeOver}>
          <Phone label="Kova: invite and earn" touch={touch}>
            {screen === "settings"
              ? <SettingsScreen nudge bio={false} onNudge={() => {}} onBio={() => {}} onInvite={() => { ap.takeOver(); setScreen("invite"); }} />
              : <InviteScreen earnings={6000} rows={ROWS} onRow={(id) => { ap.takeOver(); setSheet(id); setReminded(false); }} copied={copied} onCopy={copy} />}
            <Sheets>{row && <ReferralSheet key={row.id} row={row} reminded={reminded} onRemind={() => setReminded(true)} onClose={() => setSheet(null)} />}</Sheets>
          </Phone>
        </div>
      </Stage>
      <div className="kd__side">
        <h4>From Settings to a reward</h4>
        <p>Members earn ₦2,000 when a friend joins with their code and makes a first contribution. Each invite is tracked in three steps, so nobody has to wonder whether a reward is coming.</p>
        <div className="kd__row">
          <button type="button" className="kd__btn" onClick={() => { ap.takeOver(); setScreen(screen === "invite" ? "settings" : "invite"); setSheet(null); }}>{screen === "invite" ? "Back to Settings" : "Open Invite & Earn"}</button>
          <Reset onClick={() => { ap.takeOver(); setScreen("settings"); setSheet(null); setReminded(false); }} />
        </div>
        <p className="kd__note">Demo only. No invites are sent.</p>
      </div>
    </div>
  );
}
