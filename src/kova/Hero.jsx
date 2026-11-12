import { motion, useReducedMotion } from "motion/react";
import { allocate } from "./money";
import { POOL } from "./data";
import { Phone } from "./ui";
import { BreakdownSheet, HomeScreen, MembersScreen, NotificationsScreen, Sheets } from "./screens";

const members = POOL.slice(0, 3).map((p, i) => ({ ...p, id: i, fixed: null }));
const amounts = allocate(300000, members).amounts;
const homeItems = [
  { key: "a", kova: true, icon: "wallet", who: "@kova", action: "Your approval is required", detail: "The group is waiting for your approval.", progress: { text: "3/5 received.", pct: 60 } },
  { key: "r", who: "You", action: "Refund Initated", detail: "NGN 833,333 credited to kova wallet", icon: "refund" },
  { key: "b", who: "You", action: "Contribution amounts updated", detail: "Equal Split", icon: "list" },
];
const notifs = [{ id: "update", title: "Contribution Updated", text: "The Group Holiday target was updated. You’ve exceeded it, so your contribution is complete. Your refund goes to your kova wallet once the payout is completed.", time: "now" }];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (i) => (reduce ? {} : { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.2, 0.7, 0.2, 1] } });
  return (
    <div className="kh kst">
      <div className="kh__row">
        <motion.div className="kh__ph" {...rise(1)}>
          <Phone label="Kova: invite members to a goal"><MembersScreen members={members} amounts={amounts} total={300000} paid={[0, 0, 0]} refunds={[0, 0, 0]} owes={[0, 0, 0]} onEdit={() => {}} ready={false} /></Phone>
        </motion.div>
        <motion.div className="kh__ph" {...rise(0)}>
          <Phone label="Kova: group home with a payout waiting for approval"><HomeScreen items={homeItems} contribution={1669167} owed={833333} /></Phone>
        </motion.div>
        <motion.div className="kh__ph" {...rise(2)}>
          <Phone label="Kova: notification detail">
            <NotificationsScreen items={notifs} onOpen={() => {}} />
            <Sheets><BreakdownSheet key="h" before={1666667} after={1000000} paid={1666667} refund={666667} owes={0} completed={false} onDone={() => {}} /></Sheets>
          </Phone>
        </motion.div>
      </div>
      <p className="kh__cap">The Kova app, drawn at full size from my Figma frames</p>
    </div>
  );
}
