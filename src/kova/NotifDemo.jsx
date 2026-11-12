import { useCallback, useRef, useState } from "react";
import { Phone, Reset, Stage, dpos, useAutoplay } from "./ui";
import { BreakdownSheet, NotificationsScreen, ReceiptSheet, Sheets, WalletScreen } from "./screens";

const NOTIFS = [
  { id: "update", title: "Contribution Updated", text: "The Group Holiday target was updated. You’ve exceeded it, so your contribution is complete. Your refund goes to your kova wallet once the payout is completed.", time: "now" },
  { id: "approval", title: "Your approval is required", text: "A payout for Contributing for our trip to Barbados is waiting for you.", time: "2h" },
  { id: "group", title: "Group deleted", text: "Weekend Fund was deleted by its admin. Members can no longer access it.", time: "1d" },
];
const TXNS = [
  { id: "t2", month: "July 2025", title: "Withdrawal Successful", label: "Withdrawal", stamp: "22/07/25, 7:33 AM", amount: 1500000, sign: "-", status: "Successful", date: "25 September, 2025", time: "14:09", ref: "KV92019485", account: "GTBank ***5611" },
  { id: "t3", month: "July 2025", title: "Withdrawal Failed", label: "Withdrawal", stamp: "22/07/25, 7:33 AM", amount: 1500000, sign: "-", status: "Failed", date: "25 September, 2025", time: "14:09", ref: "KV92019485", account: "GTBank ***5611" },
  { id: "t1", month: "July 2025", title: "@femi contributed", label: "@femi Contributed", stamp: "22/07/26, 3:45 PM", amount: 50000, sign: "+", status: "Successful", date: "25 September, 2025", time: "14:09", ref: "KV92019485" },
  { id: "t4", month: "June 2025", title: "@amara contributed", label: "@amara Contributed", stamp: "22/07/25, 7:33 AM", amount: 100000, sign: "+", status: "Successful", date: "22 June, 2025", time: "07:33", ref: "KV92018840" },
  { id: "t5", month: "June 2025", title: "@femi contributed", label: "@femi Contributed", stamp: "22/07/26, 3:45 PM", amount: 50000, sign: "+", status: "Successful", date: "22 June, 2025", time: "15:45", ref: "KV92018211" },
];

export default function NotifDemo() {
  const host = useRef(null);
  const [tab, setTab] = useState("notifications");
  const [open, setOpen] = useState(null);
  const [empty, setEmpty] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hint, setHint] = useState("");
  const [touch, setTouch] = useState({ x: 200, y: 600, down: false, show: false });
  const txns = empty ? [] : TXNS;
  const t = open && open.kind === "t" ? TXNS.find((x) => x.id === open.id) : null;

  const script = useCallback(async (c) => {
    const tap = async (sel, act) => {
      const p = dpos(host.current, sel);
      if (p) setTouch({ ...p, down: false, show: true });
      await c.wait(800);
      setTouch((x) => ({ ...x, down: true })); await c.wait(150);
      setTouch((x) => ({ ...x, down: false })); act && act(); await c.wait(500);
    };
    setTab("notifications"); setOpen(null); setEmpty(false); setHint("Each notification says what changed"); setTouch({ x: 330, y: 700, down: false, show: false });
    await c.wait(1800);
    await tap('[data-n="update"]', () => setOpen({ kind: "n", id: "update" }));
    setHint("Tap for the numbers behind it");
    await c.wait(2800);
    await tap(".ks-sheet .ks-btn--primary", () => setOpen(null));
    setHint("The wallet keeps a receipt for every movement");
    await c.wait(500);
    setTab("wallet"); setTouch((x) => ({ ...x, show: false }));
    await c.wait(1700);
    await tap('[data-t="t3"]', () => setOpen({ kind: "t", id: "t3" }));
    setHint("A failed withdrawal says so, with its reference");
    await c.wait(3000);
    await tap(".ks-sheet .ks-btn--primary", () => setOpen(null));
    setTouch((x) => ({ ...x, show: false }));
    await c.wait(800);
  }, []);
  const ap = useAutoplay(script, host);

  const reset = () => { ap.takeOver(); setTab("notifications"); setOpen(null); setEmpty(false); setHint(""); };
  const copy = () => { try { navigator.clipboard?.writeText(t.ref); } catch (e) {} setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <div className="kd">
      <Stage tone="plum" hint={hint || (ap.supported ? "" : "Tap a notification")} auto={ap.supported ? ap : null} caption="Notifications and wallet">
        <div ref={host} onPointerDownCapture={ap.takeOver}>
          <Phone label="Kova: notifications and wallet" touch={touch}>
            {tab === "notifications"
              ? <NotificationsScreen items={NOTIFS} onOpen={(id) => setOpen({ kind: "n", id })} />
              : <WalletScreen balance={250000} txns={txns} empty={empty} onOpen={(id) => setOpen({ kind: "t", id })} />}
            <Sheets>
              {open && open.kind === "n" && open.id === "update" && <BreakdownSheet key="n" before={1666667} after={1000000} paid={1666667} refund={666667} owes={0} completed={false} onDone={() => setOpen(null)} />}
              {t && <ReceiptSheet key={t.id} t={t} copied={copied} onCopy={copy} onClose={() => setOpen(null)} />}
            </Sheets>
          </Phone>
        </div>
      </Stage>
      <div className="kd__side">
        <h4>Open things up</h4>
        <p>Tap a notification to see the breakdown behind it, or switch to the wallet and open a transaction to see its receipt. Close a sheet with its button, by tapping outside, or with Escape.</p>
        <div className="kd__row" role="tablist" aria-label="Screen">
          {[["notifications", "Notifications"], ["wallet", "Wallet"]].map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} aria-pressed={tab === k} className="kd__btn" onClick={() => { ap.takeOver(); setTab(k); setOpen(null); }}>{l}</button>
          ))}
          <button type="button" className="kd__btn" aria-pressed={empty} onClick={() => { ap.takeOver(); setTab("wallet"); setOpen(null); setEmpty((v) => !v); }}>{empty ? "Wallet is empty" : "Show an empty wallet"}</button>
          <Reset onClick={reset} />
        </div>
        <p className="kd__note">Notification and receipt wording follow the Kova designs. Amounts and names are demo data, and nothing here moves money.</p>
      </div>
    </div>
  );
}
