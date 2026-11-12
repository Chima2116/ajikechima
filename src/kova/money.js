// Kova demo money rules. Whole naira only: every figure in the demos is a whole-naira amount.
// Rules come from the Kova Figma file: the minimum contribution is ₦1,000, an amount set by hand becomes fixed
// and is left alone by automatic splits, and anyone who has paid more than their new share is owed the difference.
export const MIN = 1000;

export const fmt = (n) => "₦" + Math.round(n).toLocaleString("en-US");

// Splits `total` into `n` whole-naira shares that always add up. The first members take the leftover naira.
export function equalShares(total, n) {
  if (n <= 0) return [];
  const base = Math.floor(total / n);
  const extra = total - base * n;
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));
}

// members: [{ id, fixed: number | null }]. Fixed members keep their amount; the rest share what is left equally.
export function allocate(total, members) {
  const fixedSum = members.reduce((s, m) => s + (m.fixed ?? 0), 0);
  const free = members.filter((m) => m.fixed == null);
  const shares = equalShares(total - fixedSum, free.length);
  let k = 0;
  const amounts = members.map((m) => (m.fixed != null ? m.fixed : shares[k++]));
  const sum = amounts.reduce((s, a) => s + a, 0);
  const tooLow = free.length > 0 && total - fixedSum < MIN * free.length;
  return { amounts, sum, balanced: sum === total && !tooLow };
}

// The most one member can be given: the goal total, less what the others are fixed at, less ₦1,000 for each other free member.
export function maxFor(total, members, id) {
  const others = members.filter((m) => m.id !== id);
  const fixed = others.reduce((s, m) => s + (m.fixed ?? 0), 0);
  const free = others.filter((m) => m.fixed == null).length;
  return total - fixed - MIN * free;
}

export function validateFixed(total, members, id, amount) {
  const m = members.find((x) => x.id === id);
  const others = members.length - 1;
  if (!Number.isFinite(amount) || amount < MIN) return { ok: false, error: `The minimum contribution is ${fmt(MIN)}.` };
  if (amount > total) return { ok: false, error: `That’s more than the ${fmt(total)} goal total.` };
  const max = maxFor(total, members, id);
  if (amount > max) {
    const name = (m && m.name.split(" ")[0]) || "this member";
    return { ok: false, max, error: `Setting ${name} to ${fmt(amount)} leaves the other ${others} members with less than ${fmt(MIN)} each. The most you can assign here is ${fmt(max)}.` };
  }
  return { ok: true, max };
}

export const pctOf = (amount, total) => (total ? Math.round((amount / total) * 1000) / 10 : 0);
export const amountFromPct = (pct, total) => Math.round((total * pct) / 100);

// What each member owes or is owed once shares change. `paid` is what they have already put in.
export function settle(amounts, paid) {
  return amounts.map((a, i) => {
    const p = paid[i] ?? 0;
    return { share: a, paid: p, refund: Math.max(0, p - a), owes: Math.max(0, a - p) };
  });
}

// Adding members. "split": the goal total stays and everyone's share shrinks. "increase": the goal grows by one
// current average share per new member, so existing shares are unchanged.
export function addMembers(total, count, adding, mode) {
  if (mode === "increase") {
    const avg = Math.round(total / count);
    return { total: total + avg * adding, count: count + adding };
  }
  return { total, count: count + adding };
}

// Payout approvals. Every deciding contributor must approve. One rejection stops the payout for good until a new
// request is made; a declined payout can never reach "approved".
export function approvalStatus(votes) {
  if (votes.includes("rejected")) return "declined";
  if (votes.every((v) => v === "approved")) return "approved";
  return "pending";
}
export function vote(votes, index, value) {
  if (approvalStatus(votes) !== "pending") return votes;
  if (votes[index] !== "waiting") return votes;
  return votes.map((v, i) => (i === index ? value : v));
}
// Changing the payout account sends every contributor back to waiting.
export const resetVotes = (votes) => votes.map(() => "waiting");
export const approvedCount = (votes) => votes.filter((v) => v === "approved").length;
