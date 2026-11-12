import test from "node:test";
import assert from "node:assert/strict";
import * as m from "./money.js";

const sum = (a) => a.reduce((x, y) => x + y, 0);

test("equal shares always add up and differ by at most ₦1", () => {
  for (const [t, n] of [[5000000, 3], [300000, 7], [750000, 4], [1, 3], [5000000, 5]]) {
    const s = m.equalShares(t, n);
    assert.equal(sum(s), t);
    assert.ok(Math.max(...s) - Math.min(...s) <= 1);
  }
  assert.deepEqual(m.equalShares(5000000, 3), [1666667, 1666667, 1666666]);
});

test("fixed amounts stay put and the rest recalculate equally", () => {
  const r = m.allocate(750000, [{ id: 1, fixed: 250000 }, { id: 2, fixed: null }, { id: 3, fixed: null }]);
  assert.deepEqual(r.amounts, [250000, 250000, 250000]);
  const r2 = m.allocate(750000, [{ id: 1, fixed: 300000 }, { id: 2, fixed: null }, { id: 3, fixed: null }]);
  assert.deepEqual(r2.amounts, [300000, 225000, 225000]);
  assert.ok(r2.balanced);
});

test("cap leaves ₦1,000 for every other free member", () => {
  const mem = [{ id: 1, name: "David", fixed: null }, { id: 2, fixed: null }, { id: 3, fixed: null }];
  assert.equal(m.maxFor(750000, mem, 1), 748000);
  assert.equal(m.maxFor(750000, mem.slice(0, 2), 1), 749000);
  assert.equal(m.validateFixed(750000, mem, 1, 748000).ok, true);
  const bad = m.validateFixed(750000, mem, 1, 749000);
  assert.equal(bad.ok, false);
  assert.match(bad.error, /most you can assign here is ₦748,000/);
  assert.match(m.validateFixed(750000, mem, 1, 999).error, /minimum contribution is ₦1,000/);
  assert.match(m.validateFixed(750000, mem, 1, 800000).error, /more than the ₦750,000 goal total/);
});

test("fixed members count against the cap", () => {
  const mem = [{ id: 1, fixed: null }, { id: 2, fixed: 400000 }, { id: 3, fixed: null }];
  assert.equal(m.maxFor(750000, mem, 1), 349000);
});

test("percentages round trip", () => {
  assert.equal(m.pctOf(250000, 750000), 33.3);
  assert.equal(m.amountFromPct(25, 300000), 75000);
});

test("target change example: 3 members to 5 on ₦5,000,000 refunds ₦666,667", () => {
  const before = m.equalShares(5000000, 3);
  const after = m.equalShares(5000000, 5);
  assert.equal(after[0], 1000000);
  const s = m.settle(after.slice(0, 1), [before[0]]);
  assert.equal(s[0].refund, 666667);
  assert.equal(s[0].owes, 0);
});

test("split vs increase when adding members", () => {
  assert.deepEqual(m.addMembers(300000, 3, 1, "split"), { total: 300000, count: 4 });
  assert.deepEqual(m.addMembers(300000, 3, 1, "increase"), { total: 400000, count: 4 });
});

test("refunds for members who already paid, owed for those who have not", () => {
  const a = m.equalShares(300000, 4);
  const s = m.settle(a, [100000, 100000, 0, 0]);
  assert.equal(s[0].refund, 25000);
  assert.equal(s[2].owes, 75000);
  assert.equal(sum(s.map((x) => x.share)), 300000);
});

test("approvals need every deciding contributor", () => {
  let v = ["approved", "approved", "approved", "waiting", "waiting"];
  assert.equal(m.approvedCount(v), 3);
  v = m.vote(v, 3, "approved");
  assert.equal(m.approvalStatus(v), "pending");
  v = m.vote(v, 4, "approved");
  assert.equal(m.approvalStatus(v), "approved");
});

test("a rejected payout can never become approved", () => {
  let v = ["approved", "approved", "approved", "waiting", "waiting"];
  v = m.vote(v, 3, "rejected");
  assert.equal(m.approvalStatus(v), "declined");
  v = m.vote(v, 4, "approved");
  assert.equal(m.approvalStatus(v), "declined");
  assert.equal(m.approvalStatus(["approved", "approved", "approved", "approved", "rejected"]), "declined");
});

test("editing payout details resets every approval", () => {
  const v = m.resetVotes(["approved", "approved", "approved", "waiting", "waiting"]);
  assert.equal(m.approvedCount(v), 0);
  assert.equal(m.approvalStatus(v), "pending");
});
