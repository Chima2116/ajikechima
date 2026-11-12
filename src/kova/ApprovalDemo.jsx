import { useCallback, useRef, useState } from "react";
import { approvalStatus, approvedCount, fmt, resetVotes, vote } from "./money";
import { POOL } from "./data";
import { Reset, Stage, Phone, dpos, useAutoplay } from "./ui";
import { ApproveSheet, HomeScreen, Sheets } from "./screens";

const PEOPLE = [{ name: "You", av: "you" }, { name: "@cynthia.fern", av: "cynthia" }, { name: "@samuel.j", av: "samuel" }, { name: "@Bobrisky", av: "bobrisky" }, { name: "@Franco", av: "franco" }];
const ME = 0;
const START = ["waiting", "approved", "approved", "approved", "waiting"];
const ACCOUNTS = [{ name: "Adebanke Johnson", no: "0023489728", bank: "Stanbic IBTC" }, { name: "Adebanke Johnson", no: "0148820365", bank: "Access Bank" }];
const AMOUNT = 5000000;
const FEE = 50000;

export default function ApprovalDemo() {
  const host = useRef(null);
  const [votes, setVotes] = useState(START);
  const [sheet, setSheet] = useState(null); // "approve" | "declined" | null
  const [acct, setAcct] = useState(0);
  const [hint, setHint] = useState("");
  const [live, setLive] = useState("");
  const [touch, setTouch] = useState({ x: 200, y: 600, down: false, show: false });

  const status = approvalStatus(votes);
  const count = approvedCount(votes);
  const total = votes.length;
  const rej = votes.indexOf("rejected");
  const pct = (count / total) * 100;
  const nextWaiting = votes.findIndex((v, i) => v === "waiting" && i !== ME);

  const cast = (i, v) => { setVotes((x) => vote(x, i, v)); setLive(`${PEOPLE[i].name} ${v === "approved" ? "approved" : "rejected the payout"}.`); };

  // The group's activity message follows the approval state. The wording is the Kova design's.
  let action, detail, progress = { text: `${count}/${total} received.`, pct }, onClick;
  if (status === "approved") { action = "All approvals received"; detail = "Funds will now be processed."; progress = null; onClick = () => setSheet("done"); }
  else if (status === "declined") { action = rej === ME ? "You’ve rejected this payout" : `${PEOPLE[rej].name} rejected this payout`; detail = "won’t proceed."; progress = { text: "Stopped", pct: 100, bad: true }; onClick = () => setSheet("declined"); }
  else if (votes[ME] === "approved") { action = "You’ve approved the payout"; detail = `Waiting for ${total - count} more approval${total - count === 1 ? "" : "s"}.`; onClick = () => setSheet("view"); }
  else { action = "Your approval is required"; detail = "The group is waiting for your approval."; onClick = () => setSheet("approve"); }

  const items = [
    { key: "approval", kova: true, icon: "wallet", who: "@kova", action, detail, progress, onClick },
    { key: "refund", who: "You", action: "Refund Initated", detail: "NGN 833,333 credited to kova wallet", icon: "refund" },
    { key: "updated", who: "You", action: "Contribution amounts updated", detail: "Equal Split", icon: "list" },
  ];

  const reset = () => { ap.takeOver(); setVotes(START); setSheet(null); setAcct(0); setHint(""); setLive("Demo reset."); };

  // The recording: open the request, approve it, then the last person approves and the payout is released.
  const script = useCallback(async (c) => {
    const tap = async (sel, act) => {
      const p = dpos(host.current, sel);
      if (p) setTouch({ ...p, down: false, show: true });
      await c.wait(800);
      setTouch((t) => ({ ...t, down: true })); await c.wait(150);
      setTouch((t) => ({ ...t, down: false })); act && act(); await c.wait(500);
    };
    setVotes(START); setSheet(null); setHint("The group is waiting on you"); setTouch({ x: 330, y: 700, down: false, show: false });
    await c.wait(1700);
    await tap('[data-act="approval"]', () => setSheet("approve"));
    setHint("You see exactly where the money is going");
    await c.wait(2200);
    setHint("Everyone must approve. One rejection stops it");
    await c.wait(1700);
    await tap("[data-approve]", () => { setVotes((x) => vote(x, ME, "approved")); setSheet(null); });
    setTouch((t) => ({ ...t, show: false }));
    setHint("4 of 5. Waiting for one more");
    await c.wait(2300);
    setVotes((x) => vote(x, 4, "approved"));
    setHint("All five approved. The funds are released");
    await c.wait(3400);
  }, []);
  const ap = useAutoplay(script, host);

  return (
    <div className="kd">
      <Stage tone="teal" hint={hint || (ap.supported ? "" : "Tap the approval")} auto={ap.supported ? ap : null} caption="Payout approvals">
        <div ref={host} onPointerDownCapture={ap.takeOver}>
          <Phone label="Kova: payout approval" touch={touch}>
            <HomeScreen items={items} contribution={1669167} owed={833333} />
            <Sheets>
              {sheet && (
                <ApproveSheet key={sheet} mode={sheet} votes={votes} people={PEOPLE} account={ACCOUNTS[acct]} amount={AMOUNT} fee={FEE}
                  canAct={votes[ME] === "waiting" && status === "pending"} onClose={() => setSheet(null)}
                  onApprove={() => { cast(ME, "approved"); setSheet(null); }} onReject={() => { cast(ME, "rejected"); setSheet(null); }} />
              )}
            </Sheets>
          </Phone>
        </div>
      </Stage>

      <div className="kd__side">
        <h4>Run the approval</h4>
        <p>{fmt(AMOUNT)} is waiting to leave the group’s wallet. Every deciding contributor must approve, so the payout moves only when all five have. One rejection stops it, and a stopped payout never shows as processed.</p>
        <div className="kd__row">
          <button type="button" className="kd__btn" disabled={status !== "pending" || nextWaiting < 0} onClick={() => { ap.takeOver(); cast(nextWaiting, "approved"); }}>{nextWaiting >= 0 ? `${PEOPLE[nextWaiting].name} approves` : "Everyone else has approved"}</button>
          <button type="button" className="kd__btn" disabled={status !== "pending" || nextWaiting < 0} onClick={() => { ap.takeOver(); cast(nextWaiting, "rejected"); }}>{nextWaiting >= 0 ? `${PEOPLE[nextWaiting].name} rejects` : "No one left to reject"}</button>
          <button type="button" className="kd__btn" disabled={status === "approved"} onClick={() => { ap.takeOver(); const n = (acct + 1) % 2; setAcct(n); setVotes((x) => resetVotes(x)); setLive("Payout account changed. Every approval was reset."); }}>Change the payout account</button>
          {status === "declined" && <button type="button" className="kd__btn" onClick={() => { ap.takeOver(); setVotes(START); setLive("A new payout request was submitted."); }}>Submit a new request</button>}
          <Reset onClick={reset} />
        </div>
        <dl className="kd__stat">
          <div><dt>Approved</dt><dd>{count} of {total}</dd></div>
          <div><dt>Payout</dt><dd>{status === "approved" ? "Processing" : status === "declined" ? "Declined" : "Not released"}</dd></div>
        </dl>
        <p className="kd__note">Changing the payout account resets every approval, so nobody approves one account and finds another used. Nothing here connects to a bank.</p>
        <div className="kd__live" aria-live="polite">{live}</div>
      </div>
    </div>
  );
}
