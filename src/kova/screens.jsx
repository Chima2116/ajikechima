import { AnimatePresence, motion } from "motion/react";
import { SHEET } from "./ui";
import { fmt, pctOf } from "./money";

/* Kova screens, drawn at the app's real 402 x 874 size from the Figma frames. */
const nf = (n) => Math.round(n).toLocaleString("en-US");
export const Ngn = ({ n, bold = true }) => <>NGN {bold ? <b>{nf(n)}</b> : nf(n)}</>;

const AV = { you: "you", cynthia: "cynthia", samuel: "samuel", bobrisky: "bobrisky", franco: "franco" };
export function Av({ who, name = "", size = 44 }) {
  const key = AV[who];
  if (key) {
    const f = size <= 26 && who !== "you" ? (who === "cynthia" ? "cynthia-s" : who) : who === "you" && size <= 26 ? "you-s" : key;
    return <img className="ks-av" src={`../assets/kova/av/${f}.png`} width={size} height={size} alt="" style={{ width: size, height: size }} />;
  }
  const ini = name.replace("@", "").split(/[ .]/).filter(Boolean).slice(0, 2).map((s) => s[0].toUpperCase()).join("");
  return <span className="ks-av ks-av--ini" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">{ini}</span>;
}

export function StatusBar({ light }) {
  return (
    <div className={"ks-status" + (light ? " is-light" : "")} aria-hidden="true">
      <span>9:41</span>
      <span className="ks-status__r">
        <svg width="18" height="12" viewBox="0 0 18 12"><path fill="currentColor" d="M1 8h2.5v3H1zM5.5 6H8v5H5.5zM10 3.5h2.5V11H10zM14.5 1H17v10h-2.5z" /></svg>
        <svg width="17" height="12" viewBox="0 0 17 12"><path fill="currentColor" d="M8.5 2.3c2.2 0 4.2.9 5.7 2.3l1-1.1A9.6 9.6 0 0 0 8.5.8 9.6 9.6 0 0 0 1.8 3.5l1 1.1a8.1 8.1 0 0 1 5.7-2.3zm0 3.4c1.3 0 2.5.5 3.4 1.3l1-1.1a6.6 6.6 0 0 0-4.4-1.7c-1.7 0-3.2.6-4.4 1.7l1 1.1c.9-.8 2.1-1.3 3.4-1.3zM8.5 9l1.8 1.9L8.5 12.5 6.7 10.9z" /></svg>
        <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="19" height="8" rx="2" fill="currentColor" /><path d="M24 4v4c.8-.3 1.4-1 1.4-2s-.6-1.7-1.4-2z" fill="currentColor" opacity=".45" /></svg>
      </span>
    </div>
  );
}
const HomeBar = ({ light }) => <i className={"ks-homebar" + (light ? " is-light" : "")} aria-hidden="true" />;
const Back = ({ light }) => <span className={"ks-back" + (light ? " is-light" : "")} aria-hidden="true"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M11 3.5 5.5 9l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>;

function Overlay({ children, onClose, label, flush }) {
  return (
    <div className="ks-over">
      <motion.div className="ks-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose} />
      <motion.div className={"ks-sheet" + (flush ? " is-flush" : "")} role="dialog" aria-modal="true" aria-label={label} initial={{ y: "104%" }} animate={{ y: 0 }} exit={{ y: "104%" }} transition={SHEET}>
        {children}
      </motion.div>
    </div>
  );
}
export const Sheets = ({ children }) => <AnimatePresence>{children}</AnimatePresence>;

export const Close = ({ onClick }) => <button type="button" className="ks-x" onClick={onClick} aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 2l6 6M8 2L2 8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></svg></button>;
const Btn = ({ kind = "primary", children, ...p }) => <button type="button" className={"ks-btn ks-btn--" + kind} {...p}>{children}</button>;

/* ---------- Split: members ---------- */
export function MembersScreen({ members, amounts, total, paid, refunds, owes, onEdit, ready, step = 4 }) {
  const missing = Math.max(0, 3 - members.length);
  return (
    <>
      <StatusBar />
      <div className="ks-top">
        <Back />
        <span className="ks-steps" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((i) => <i key={i} className={i < step ? "on" : i === step ? "cur" : ""} />)}
        </span>
        <span className="ks-link">Cancel</span>
      </div>
      <div className="ks-scroll ks-pad" style={{ top: 118, bottom: 92 }}>
        <h5 className="ks-h">Invite members to your goal</h5>
        <p className="ks-sub">Invite members from your group and set amounts for each member. They’ll receive an invitation to join <b>House bills.</b></p>
        <div className="ks-goal">
          <span><small>Total Goal Target</small><b>{fmt(total)}</b></span>
          <span className="r"><small>Goal</small><b>Group Holiday</b></span>
        </div>
        <div className="ks-row ks-between ks-sec"><h6>Members</h6><span className="ks-link">Add members</span></div>
        <p className="ks-cap">Tap on each member to edit</p>
        <ul className="ks-cards">
          <AnimatePresence initial={false}>
            {members.map((m, i) => (
              <motion.li key={m.id} layout transition={{ duration: 0.28, ease: "easeOut" }} initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
                <button type="button" className="ks-mem" data-m={m.id} onClick={() => onEdit(m.id)} aria-label={`Edit ${m.name}, ${fmt(amounts[i])}`}>
                  <span className="ks-row">
                    <Av who={m.av} name={m.name} size={44} />
                    <span className="ks-grow"><b>{m.name}</b><small>{m.handle}</small></span>
                    <span className="ks-col-r"><span className="ks-link">Edit</span><span className={"ks-chip " + (m.fixed != null ? "is-manual" : "")}>{m.fixed != null ? "Manual Split" : "Kova Split"}</span></span>
                  </span>
                  <i className="ks-rule" />
                  <span className="ks-row ks-between ks-fund">
                    {paid[i] > 0 && <span><small>Already Funded</small><span className="ks-val"><Ngn n={paid[i]} /></span></span>}
                    <span className={paid[i] > 0 ? "r" : ""}><small>Suggested Target</small><span className="ks-val"><Ngn n={amounts[i]} /> <em className="ks-pct">{pctOf(amounts[i], total)}%</em></span></span>
                  </span>
                  {refunds[i] > 0 && <span className="ks-strip">Refund due for <Ngn n={refunds[i]} bold={false} /></span>}
                  {owes[i] > 0 && paid[i] > 0 && <span className="ks-strip is-owe"><Ngn n={owes[i]} bold={false} /> still to fund</span>}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {missing > 0 && <p className="ks-note">Invite <b>{missing}</b> more members from your group.</p>}
      </div>
      <div className="ks-foot"><Btn kind={ready ? "primary" : "off"} disabled={!ready}>Continue</Btn></div>
      <HomeBar />
    </>
  );
}

export function EditSheet({ member, total, unit, setUnit, raw, setRaw, amount, pct, v, preview, onSave, onCancel, onAuto }) {
  return (
    <Overlay onClose={onCancel} label={`Set ${member.name}'s contribution`}>
      <Close onClick={onCancel} />
      <div className="ks-edit">
        <div className="ks-ctr"><Av who={member.av} name={member.name} size={64} /><b className="ks-nm">{member.name}</b><small className="ks-hd">{member.handle}</small></div>
        <i className="ks-rule" />
        <p className="ks-p">Set this member’s contribution by amount or percentage. Changes will recalculate the remaining Kova Split contributions equally.</p>
        <span className="ks-badge">Total Goal Target: <Ngn n={total} bold={false} /></span>
        <div className="ks-inputs">
          <label className="ks-in ks-in--a"><span className="sr">Amount in naira</span><input inputMode="numeric" value={unit === "amount" ? (raw === "" ? "" : nf(+raw)) : nf(amount || 0)} onFocus={() => setUnit("amount")} onChange={(e) => { setUnit("amount"); setRaw(e.target.value.replace(/[^\d]/g, "")); }} aria-invalid={!v.ok} data-f="amount" /></label>
          <span className="ks-or">or</span>
          <label className="ks-in ks-in--p"><span className="sr">Percentage</span><input inputMode="decimal" value={unit === "percentage" ? raw : String(pct)} onFocus={() => { setUnit("percentage"); setRaw(String(pct)); }} onChange={(e) => { setUnit("percentage"); setRaw(e.target.value.replace(/[^\d.]/g, "")); }} aria-invalid={!v.ok} />{unit === "percentage" ? <i>%</i> : <i>%</i>}</label>
        </div>
        <p className={"ks-info" + (v.ok ? "" : " is-err")} role={v.ok ? undefined : "alert"}>{v.ok ? "Once you change this amount, it becomes fixed and won’t be affected by future automatic split changes." : v.error}</p>
        <div className="ks-prev">
          <small>Live Recalculation Preview</small>
          {preview.map(({ x, a }) => (
            <span className="ks-prow" key={x.id}><Av who={x.av} name={x.name} size={20} /><b>{x.id === member.id ? "You" === x.name ? "You" : x.name : x.name}</b><span className="ks-sp" /><span><Ngn n={a} bold={false} /> ({pctOf(a, total)}%)</span></span>
          ))}
        </div>
        <Btn kind={v.ok ? "primary" : "off"} disabled={!v.ok} onClick={onSave}>Save Changes</Btn>
        {member.fixed != null ? <Btn kind="plain" onClick={onAuto}>Back to automatic split</Btn> : <Btn kind="plain" onClick={onCancel}>Cancel</Btn>}
      </div>
    </Overlay>
  );
}

/* ---------- Approvals: group home + approve sheet ---------- */
const Ring = ({ pct, done }) => (
  <span className={"ks-ring" + (done ? " is-done" : "")} aria-hidden="true">{done ? <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3.5 8.4 6.6 11.5 12.5 5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg> : `${pct}%`}</span>
);
const Badge = ({ icon }) => <i className="ks-bdg" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12"><rect x="2" y="2.5" width="8" height="7" rx="1.6" fill="none" stroke="#fff" strokeWidth="1.2" />{icon === "wallet" ? <path d="M3.5 6h5" stroke="#fff" strokeWidth="1.2" /> : <path d="M4 5h4" stroke="#fff" strokeWidth="1.2" />}</svg></i>;

export function HomeScreen({ items, contribution = 1669167, owed = 833333, onApprove }) {
  return (
    <>
      <div className="ks-hero">
        <StatusBar light />
        <div className="ks-herotop"><Back light /><span className="ks-ctr2"><small>The Girls</small><b>Group Holiday</b></span><i className="ks-dots" aria-hidden="true">•••</i></div>
        <div className="ks-stats">
          <span><small>Total Goal</small><b>NGN 5,000,000</b><em>NGN 3,500,000 left</em><Ring pct={0} /></span>
          <i className="ks-vr" />
          <span><small>Your Contribution</small><b>NGN {nf(contribution)}</b><em>NGN {nf(owed)} owed</em><Ring done /></span>
        </div>
        <div className="ks-heroBtns"><span className="ks-hb">View breakdown</span><span className="ks-hb is-w">Add to goal</span></div>
      </div>
      <div className="ks-tabs2"><span className="on">Activity <i className="ks-dot" /></span><span>About</span><i className="ks-uline" /></div>
      <div className="ks-scroll ks-pad" style={{ top: 414, bottom: 0 }}>
        <h6 className="ks-today">Today</h6>
        <ul className="ks-acts">
          <AnimatePresence initial={false}>
            {items.map((it) => (
              <motion.li key={it.key} layout transition={{ duration: 0.3, ease: "easeOut" }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <button type="button" className="ks-act" data-act={it.key} onClick={it.onClick} disabled={!it.onClick}>
                  <span className="ks-actav">{it.kova ? <span className="ks-kova" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 14.5 10 3l6 11.5H4z" fill="#fff" opacity=".9" /><circle cx="10" cy="13" r="2" fill="#13002e" /></svg></span> : <Av who="you" size={40} />}<Badge icon={it.icon} /></span>
                  <span className="ks-actx">
                    <span className="ks-row ks-between"><b>{it.who}</b><small className="ks-now">now</small></span>
                    <span className="ks-line"><span className="g">{it.action}</span><i className="ks-bul" /><span>{it.detail}</span></span>
                    {it.progress && (
                      <span className="ks-prog"><span className="ks-row ks-between"><small>Approval Progress</small><small className="d">{it.progress.text}</small></span><span className="ks-bar"><motion.i initial={false} animate={{ width: `${it.progress.pct}%` }} transition={{ duration: 0.5, ease: "easeOut" }} className={it.progress.bad ? "bad" : ""} /></span></span>
                    )}
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
      <HomeBar />
    </>
  );
}

const CHIP = { approved: ["Approved", "ok"], waiting: ["Pending", "wait"], rejected: ["Rejected", "no"] };
export function ApproveSheet({ mode, votes, people, account, amount, fee, onApprove, onReject, onClose, canAct }) {
  const count = votes.filter((v) => v === "approved").length;
  const T = {
    approve: ["Approve payout", "Please confirm you approve sending the payout to the provided account."],
    view: ["Payout Approval", "Waiting for remaining deciding contributors, funds will be released once target approvals are met"],
    done: ["🎉 All Approvals Received", "The payout has received all required approvals. Funds are now being processed."],
    declined: ["Payout Declined", "This payout won’t proceed until a new request is submitted."],
  }[mode];
  const details = mode !== "done";
  return (
    <Overlay onClose={onClose} label={T[0]}>
      <Close onClick={onClose} />
      <div className="ks-appr">
        {mode === "approve" && <span className="ks-shield" aria-hidden="true"><svg width="40" height="42" viewBox="0 0 40 42"><path d="M20 1 4 7v11c0 11 7 20 16 23 9-3 16-12 16-23V7z" fill="#13002e" /><path d="m13 21 5 5 9-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></span>}
        <h5 className={"ks-h2" + (mode === "approve" ? "" : " is-t")}>{T[0]}</h5>
        <p className="ks-p">{T[1]}</p>
        {details && (
          <>
            <dl className="ks-dl">
              <div><dt>Account name:</dt><dd>{account.name}</dd></div>
              <div><dt>Account number:</dt><dd>{account.no}</dd></div>
              <div><dt>Bank</dt><dd>{account.bank}</dd></div>
            </dl>
            <i className="ks-rule" />
            <div className="ks-row ks-between ks-pay">
              <span><small>Payout amount:</small><b>NGN {nf(amount)}</b></span>
              {mode === "approve" && <span><small>Fees:</small><b>{nf(fee)}</b></span>}
            </div>
          </>
        )}
        <div className="ks-row ks-between ks-dh"><b>Deciding Contributors</b><small>{count}/{votes.length} received.</small></div>
        <ul className="ks-voters">
          {people.map((p, i) => (
            <li key={p.name}><Av who={p.av} name={p.name} size={20} /><span className="ks-grow">{p.name}</span><motion.span layout key={votes[i]} initial={{ scale: 0.85, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className={"ks-pill is-" + CHIP[votes[i]][1]}>{CHIP[votes[i]][0]}</motion.span></li>
          ))}
        </ul>
        {mode === "approve" && canAct && (
          <div className="ks-two"><Btn kind="danger" onClick={onReject}>Reject</Btn><Btn kind="primary" onClick={onApprove} data-approve>Approve</Btn></div>
        )}
      </div>
    </Overlay>
  );
}

/* ---------- Notifications ---------- */
export function NotificationsScreen({ items, onOpen }) {
  return (
    <>
      <StatusBar />
      <div className="ks-top"><Back /></div>
      <div className="ks-scroll ks-pad" style={{ top: 118, bottom: 0 }}>
        <h5 className="ks-h">Notifications</h5>
        <p className="ks-sub">Stay on top of updates, contributions, and goal activity. Tap any notification to see more details.</p>
        <ul className="ks-nlist">
          {items.map((n) => (
            <li key={n.id}>
              <button type="button" className="ks-n" data-n={n.id} onClick={() => onOpen(n.id)}>
                <span className="ks-nic" aria-hidden="true">{n.id === "update" ? <svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke="#fff" strokeWidth="1.4" /><circle cx="10" cy="10" r="3.6" fill="none" stroke="#fff" strokeWidth="1.4" /><circle cx="10" cy="10" r="1" fill="#fff" /></svg> : <svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 2 3 4.5v4.2C3 12.4 5.6 15.4 9 16.5c3.4-1.1 6-4.1 6-7.8V4.5z" fill="none" stroke="#fff" strokeWidth="1.4" /><path d="m6.5 9 2 2 3.5-4" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
                <span className="ks-ntx"><b>{n.title}</b><span>{n.text}</span><small>{n.time}</small></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <HomeBar />
    </>
  );
}

export function BreakdownSheet({ before, after, paid, refund, owes, completed, onDone }) {
  const reduced = refund > 0;
  return (
    <Overlay onClose={onDone} label="Contribution breakdown" flush>
      <div className="ks-brk">
        <h5 className="ks-h2">{reduced ? "You’ve completed your contribution" : owes > 0 ? "Your contribution has changed" : "Contribution Breakdown"}</h5>
        <p className="ks-p2">{reduced ? "Your contribution target has been reduced. You’ve met the new requirement." : owes > 0 ? "Your target has increased. You have a little more to contribute." : "Nothing has changed."}</p>
        <h6 className="ks-bt">Contribution Breakdown</h6>
        <dl className="ks-kv">
          <div><dt>Previous Target</dt><dd>NGN {nf(before)}</dd></div>
          <div><dt>New Target</dt><dd>NGN {nf(after)}</dd></div>
          <div><dt>Amount Contributed</dt><dd>NGN {nf(paid)}</dd></div>
          <div><dt>{owes > 0 ? "Still to pay" : "Refund Credited"}</dt><dd>NGN {nf(owes > 0 ? owes : refund)}</dd></div>
        </dl>
        {reduced && <p className="ks-info">{completed ? `NGN ${nf(refund)} has been credited to your kova wallet.` : `NGN ${nf(refund)} refund will be credited to your kova wallet once payout has been completed.`}</p>}
        <Btn kind="primary" onClick={onDone}>Done</Btn>
      </div>
    </Overlay>
  );
}

/* ---------- Wallet ---------- */
const BalCard = ({ balance }) => (
  <div className="ks-bal"><small>Goal Wallet</small><b>NGN {nf(balance)}.00</b>
    <svg className="ks-bal__sw" viewBox="0 0 200 80" aria-hidden="true"><circle cx="150" cy="90" r="70" fill="#fff" opacity=".09" /><circle cx="190" cy="40" r="60" fill="#fff" opacity=".07" /></svg>
  </div>
);
export function WalletScreen({ balance, txns, onOpen, empty }) {
  const months = [...new Set(txns.map((t) => t.month))];
  return (
    <>
      <StatusBar />
      <div className="ks-top"><Back /><span className="ks-ttl">Goal Transactions</span></div>
      <div className="ks-scroll ks-pad" style={{ top: 118, bottom: 0 }}>
        <BalCard balance={balance} />
        {empty ? (
          <div className="ks-empty"><svg width="40" height="44" viewBox="0 0 40 44" aria-hidden="true"><path d="M7 3h26v38l-4-3-4 3-5-3-5 3-4-3-4 3z" fill="none" stroke="#aaa" strokeWidth="2.4" strokeLinejoin="round" /><path d="M13 14h14M13 21h14M13 28h9" stroke="#aaa" strokeWidth="2.4" strokeLinecap="round" /></svg><b>No wallet transactions</b><span>Money added and withdrawals will appear here.</span></div>
        ) : (
          <>
            <h6 className="ks-th">Transaction History</h6>
            {months.map((m) => (
              <div key={m}>
                <p className="ks-cap ks-mo">{m}</p>
                <ul className="ks-tx">
                  {txns.filter((t) => t.month === m).map((t) => (
                    <li key={t.id}>
                      <button type="button" className="ks-t" data-t={t.id} onClick={() => onOpen(t.id)}>
                        <span className="ks-trow"><span className="ks-tt">{t.title}</span></span>
                        <span className="ks-trow"><small>{t.stamp}</small><span className="ks-ta">{t.sign === "-" ? "- " : ""}NGN {nf(t.amount)}</span></span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        )}
      </div>
      <HomeBar />
    </>
  );
}

export function ReceiptSheet({ t, copied, onCopy, onClose }) {
  return (
    <Overlay onClose={onClose} label={t.label}>
      <div className="ks-rec">
        <span className="ks-pillbig">{t.label}</span>
        <dl className="ks-kv ks-kv--lg">
          <div><dt>Amount:</dt><dd>{t.sign === "-" ? "- " : ""}NGN {nf(t.amount)}</dd></div>
          <div><dt>Reference Code:</dt><dd>{t.ref}<button type="button" className="ks-copy" onClick={onCopy} aria-label={copied ? "Copied" : "Copy reference code"}>{copied ? "✓" : <svg width="14" height="14" viewBox="0 0 14 14"><rect x="4" y="4" width="8" height="8" rx="1.6" fill="currentColor" /><path d="M9.5 2.2H3.6a1.4 1.4 0 0 0-1.4 1.4v5.9" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>}</button></dd></div>
          {t.account && <div><dt>Account:</dt><dd>{t.account}</dd></div>}
          <div><dt>Date:</dt><dd>{t.date}</dd></div>
          <div><dt>Time:</dt><dd>{t.time}</dd></div>
          <div><dt>Status:</dt><dd className={t.status === "Failed" ? "is-bad" : "is-good"}>{t.status}</dd></div>
        </dl>
        <Btn kind="primary" onClick={onClose}>Share Receipt</Btn>
      </div>
    </Overlay>
  );
}

/* ---------- Contributor type ---------- */
const TILE = { active: ["A", "#e3ecf6"], deciding: ["D", "#f8dfe0"], silent: ["S", "#ece8f4"] };
export function RoleScreen({ roles, id, onPick }) {
  return (
    <>
      <StatusBar />
      <div className="ks-top"><Back /><span className="ks-steps" aria-hidden="true">{[1, 2, 3, 4, 5, 6].map((i) => <i key={i} className={i < 5 ? "on" : i === 5 ? "cur" : ""} />)}</span><span className="ks-link">Cancel</span></div>
      <div className="ks-scroll ks-pad" style={{ top: 118, bottom: 92 }}>
        <h5 className="ks-h">Select your contributor type</h5>
        <p className="ks-sub">Contributors can choose their own role based on how involved they want to be. Each role determines the level of updates and approval rights they’ll have.</p>
        <ul className="ks-roles" role="radiogroup" aria-label="Contributor type">
          {roles.map((r) => (
            <li key={r.id}>
              <button type="button" role="radio" aria-checked={id === r.id} className={"ks-role" + (id === r.id ? " on" : "")} onClick={() => onPick(r.id)} data-r={r.id}>
                <span className="ks-tile" style={{ background: TILE[r.id][1] }} aria-hidden="true">{TILE[r.id][0]}</span>
                <span><b>{r.name}</b><small>{r.blurb}</small></span>
                <span className="ks-rad" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="ks-foot"><Btn kind="primary">Continue</Btn></div>
      <HomeBar />
    </>
  );
}

/* ---------- Nudge: group About tab, nudge modal, toast, settings ---------- */
const Chev = () => <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M7 3.5 12.5 9 7 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Toggle = ({ on, onClick, label }) => <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className={"ks-tg" + (on ? " on" : "")}><i /></button>;

export function AboutScreen({ members, onBell, toast }) {
  return (
    <>
      <div className="ks-hero">
        <StatusBar light />
        <div className="ks-herotop"><Back light /><span className="ks-ctr2"><small>The Girls</small><b>Group Holiday</b></span></div>
        <div className="ks-stats">
          <span><small>Total Goal</small><b>NGN 5,000,000</b><em>NGN 2,500,000 left</em><Ring pct={0} /></span>
          <i className="ks-vr" />
          <span><small>Your Contribution</small><b>NGN 2,500,000</b><em>NGN 2,500,000 left</em><Ring pct={0} /></span>
        </div>
        <div className="ks-heroBtns"><span className="ks-hb">View breakdown</span><span className="ks-hb is-w">Add to goal</span></div>
      </div>
      <div className="ks-tabs2"><span>Activity</span><span className="on">About</span><i className="ks-uline" style={{ left: 271 }} /></div>
      <div className="ks-scroll ks-pad ks-about" style={{ top: 414, bottom: 0 }}>
        <p className="ks-desc">Contributing for our trip to Barbados</p>
        <i className="ks-rule" />
        <p className="ks-info2"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="2.5" y="3.5" width="13" height="12" rx="2.4" fill="#13002e" /><path d="M2.5 7.5h13" stroke="#f4f4f4" strokeWidth="1.4" /></svg>Created 4 Jul 2025 by <span className="ks-hdl">@bankybabyy</span></p>
        <p className="ks-info2"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="6.6" fill="none" stroke="#13002e" strokeWidth="1.5" /><path d="M9 5.4V9l2.4 1.5" fill="none" stroke="#13002e" strokeWidth="1.5" strokeLinecap="round" /></svg>Deadline: 12 December 2025</p>
        <i className="ks-rule" />
        <small className="ks-tcl">Total Contribution</small>
        <p className="ks-tc">NGN 5,000,000</p>
        <i className="ks-rule" />
        <h6 className="ks-mh">Members</h6>
        <ul className="ks-mlist">
          {members.map((m) => (
            <li key={m.handle}>
              <span className="ks-avw"><Av who={m.av} name={m.name} size={44} /><i className={"ks-lt " + m.role.toLowerCase()}>{m.role}</i></span>
              <span className="ks-grow">
                <span className="ks-row" style={{ gap: 8 }}><b>{m.name}</b>{m.admin && <i className="ks-admin">ADMIN</i>}</span>
                <small className="ks-hd2">{m.handle}</small>
                {m.owes && <em className="ks-owes">Owes NGN {nf(m.owes)}.00</em>}
              </span>
              {m.owes && <button type="button" className="ks-bell" data-bell onClick={onBell} aria-label={`Nudge ${m.name}`}><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3a4.5 4.5 0 0 0-4.5 4.5c0 3-1.3 4.4-1.8 5h12.6c-.5-.6-1.8-2-1.8-5A4.5 4.5 0 0 0 10 3zM8.4 15.6a1.7 1.7 0 0 0 3.2 0" fill="none" stroke="#555" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></button>}
            </li>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {toast && <motion.div key="toast" className="ks-toast" role="status" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -80, opacity: 0 }} transition={SHEET}>{toast}</motion.div>}
      </AnimatePresence>
      <HomeBar />
    </>
  );
}

export function NudgeSheet({ name, again, setAgain, onNudge, onCancel }) {
  return (
    <Overlay onClose={onCancel} label="Nudge a member">
      <div className="ks-nud">
        <Close onClick={onCancel} />
        <h5 className="ks-h3">You are about to nudge a member</h5>
        <p className="ks-p">When you nudge a member of your goal, they are reminded to make payment towards the goal</p>
        <button type="button" className="ks-chk" role="checkbox" aria-checked={again} onClick={() => setAgain(!again)}><i className={again ? "on" : ""}>{again && <svg width="12" height="12" viewBox="0 0 12 12"><path d="m2.5 6.3 2.4 2.4 4.6-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}</i>Got it, don’t show this again</button>
        <Btn kind="primary" onClick={onNudge} data-nudge>Nudge</Btn>
        <Btn kind="outline" onClick={onCancel}>Cancel</Btn>
      </div>
    </Overlay>
  );
}

export function SettingsScreen({ nudge, onNudge, bio, onBio, onInvite }) {
  return (
    <>
      <StatusBar />
      <h5 className="ks-stt">Settings</h5>
      <div className="ks-scroll" style={{ top: 118, bottom: 96, padding: "6px 16px 24px" }}>
        <div className="ks-set ks-prof"><Av who="you" size={64} /><span className="ks-grow"><b>Adebanke Johnson</b><small>@bankybabyy</small></span><Chev /></div>
        <div className="ks-set">
          <div className="ks-srow"><span>Change password</span><Chev /></div>
          <div className="ks-srow"><span>Change Transaction PIN</span><Chev /></div>
          <div className="ks-srow"><span>Biometric Login</span><Toggle on={bio} onClick={onBio} label="Biometric login" /></div>
        </div>
        <div className="ks-set">
          <div className="ks-srow"><span>Notifications</span><Chev /></div>
          <div className="ks-srow" data-nudge-row><span>Show nudge reminders</span><Toggle on={nudge} onClick={onNudge} label="Show nudge reminders" /></div>
        </div>
        <div className="ks-set">
          <button type="button" className="ks-srow ks-srow--b" data-invite onClick={onInvite}><span>Invite &amp; Earn</span></button>
          <div className="ks-srow"><span>Terms of Service</span></div>
          <div className="ks-srow"><span>Privacy Policy</span></div>
        </div>
      </div>
      <nav className="ks-nav" aria-hidden="true">
        {[["Home", "M4 11 12 4l8 7v9H4z"], ["Wallet", "M4 7h14a2 2 0 0 1 2 2v9H6a2 2 0 0 1-2-2z"], null, ["Activity", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"], ["Settings", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"]].map((it, i) => it
          ? <span key={i} className={it[0] === "Settings" ? "on" : ""}><svg width="26" height="26" viewBox="0 0 24 24"><path d={it[1]} fill={it[0] === "Settings" ? "#9e2057" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg><small>{it[0]}</small></span>
          : <span key={i} className="plus"><i><svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="8" fill="none" stroke="#fff" strokeWidth="1.6" /><path d="M11 7.5v7M7.5 11h7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></svg></i></span>)}
      </nav>
      <HomeBar />
    </>
  );
}

/* ---------- Invite & Earn ---------- */
export function InviteScreen({ earnings, rows, onRow, copied, onCopy }) {
  return (
    <>
      <StatusBar />
      <div className="ks-top"><Back /></div>
      <div className="ks-scroll ks-pad" style={{ top: 118, bottom: 0 }}>
        <h5 className="ks-h">Earn NGN 2,000 for every friend you refer</h5>
        <p className="ks-sub">Share kova with your friends and earn ₦2,000 when they join and make their first contribution.</p>
        <div className="ks-earn"><small>Referral Earnings</small><b>NGN <Count n={earnings} />.00</b><svg className="ks-bal__sw" viewBox="0 0 200 80" aria-hidden="true"><circle cx="150" cy="90" r="70" fill="#fff" opacity=".1" /><circle cx="190" cy="40" r="60" fill="#fff" opacity=".07" /></svg></div>
        <div className="ks-code"><span>bankybabyy</span><i /><button type="button" data-copy onClick={onCopy} aria-label={copied ? "Copied" : "Copy invite code"}>{copied ? <svg width="22" height="22" viewBox="0 0 22 22"><path d="m5 11.5 4 4 8-9" fill="none" stroke="#2f7a4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg> : <svg width="24" height="24" viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2.4" fill="none" stroke="#444" strokeWidth="1.6" /><path d="M16 5.5H7.5A2 2 0 0 0 5.5 7.5V16" fill="none" stroke="#444" strokeWidth="1.6" /></svg>}</button></div>
        <Btn kind="primary" style={{ marginTop: 10 }}>Share &amp; Earn</Btn>
        <div className="ks-how">
          <b>How it works</b>
          {["Share your invite link or code with friends.", "They sign up on Kova using your link.", "They make their first contribution of up to NGN 10,000 to any goal.", "You instantly earn NGN 2,000."].map((t, i) => <p key={i}><i>{i + 1}</i>{t}</p>)}
        </div>
        <div className="ks-how ks-ra">
          <b>Referral Activity</b>
          <ul>
            {rows.map((r) => (
              <li key={r.id}>
                <button type="button" className="ks-rrow" data-ref={r.id} onClick={() => onRow(r.id)}>
                  <Av who={r.av} name={r.name} size={44} />
                  <span className="ks-grow"><b>{r.name}</b><small className={r.done ? "ok" : ""}>{r.done ? "Reward earned" : "Waiting for contribution"}</small></span>
                  <span className={"ks-ramt" + (r.done ? " ok" : "")}>{r.done ? "+ NGN 2000" : "NGN 0"}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <HomeBar />
    </>
  );
}
function Count({ n }) { return <>{nf(n)}</>; }

export function ReferralSheet({ row, reminded, onRemind, onClose }) {
  const steps = [["Joined kova with your code", "Completed", "ok"], ["Makes their first contribution", row.done ? "Completed" : "Pending", row.done ? "ok" : "pend"], [`You earned NGN 2,000`, row.done ? "Completed" : "Locked", row.done ? "ok" : "lock"]];
  return (
    <Overlay onClose={onClose} label="Referral progress" flush>
      <div className="ks-ref">
        <i className="ks-grab" aria-hidden="true" />
        <div className="ks-row ks-refh"><Av who={row.av} name={row.name} size={40} /><span className="ks-grow"><b>{row.name}</b><small>{row.done ? "Reward earned" : "Waiting for contribution"}</small></span><span className={"ks-ramt lg" + (row.done ? " ok" : "")}>{row.done ? "+ NGN 2000" : "NGN 0"}</span></div>
        <ol className="ks-tl">
          {steps.map(([t, s, k], i) => (
            <li key={t} className={"s-" + k}><i>{k === "ok" && <svg width="12" height="12" viewBox="0 0 12 12"><path d="m2.6 6.3 2.4 2.4 4.4-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}</i><span><b>{t}</b><small className={k}>{s}</small></span></li>
          ))}
        </ol>
        {!row.done && <Btn kind="primary" onClick={onRemind} data-remind>{reminded ? "Reminder sent" : "Send Reminder"}</Btn>}
      </div>
    </Overlay>
  );
}

/* ---------- Contribute: amount pills ---------- */
const Flag = () => <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="3" y="4" width="20" height="18" rx="3" fill="#fff" /><rect x="3" y="4" width="7" height="18" rx="3" fill="#0a8a4a" /><rect x="16" y="4" width="7" height="18" rx="3" fill="#0a8a4a" /></svg>;
export function PaymentScreen({ mode, amount, onPill, onType, remaining, pills, ready, onContinue }) {
  const req = mode === "request";
  return (
    <>
      <StatusBar />
      <div className="ks-top"><Back />{req && <span className="ks-link">Cancel</span>}</div>
      <div className="ks-scroll ks-pad" style={{ top: 118, bottom: 92 }}>
        <h5 className="ks-h">{req ? "How much do you need help with?" : "Make payment towards goal"}</h5>
        {!req && <p className="ks-sub">You’re about to make a contribution toward this goal. How much would you like to add from your total contribution?</p>}
        <div className="ks-rem"><small>Your remaining contribution:</small><b>NGN {nf(remaining)}</b></div>
        <small className="ks-al">{req ? "Amount" : "Contribution amount"}</small>
        <div className="ks-amt">
          <span className="ks-cur"><Flag />NGN</span>
          <label className="ks-field"><span className="sr">Amount in naira</span><input data-amt inputMode="numeric" placeholder="e.g., 200,000" value={amount ? nf(amount) : ""} onChange={(e) => onType(Number(e.target.value.replace(/[^\d]/g, "")))} /></label>
        </div>
        {req && <p className="ks-cap" style={{ margin: "10px 0 0 !important", color: "var(--mut)", fontSize: 14 }}>You can request all or part of your remaining obligation.</p>}
        <div className="ks-pills">
          {pills.map((p) => <button key={p} type="button" data-pill={p} className={"ks-pill2" + (amount === p ? " on" : "")} onClick={() => onPill(p)}>NGN {nf(p)}</button>)}
        </div>
      </div>
      <div className="ks-foot"><Btn kind={ready ? "primary" : "off"} disabled={!ready} onClick={onContinue} data-continue>Continue</Btn></div>
      <HomeBar />
    </>
  );
}
