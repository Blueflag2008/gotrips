import test from 'node:test';
import assert from 'node:assert/strict';

// ============================================================================
// DETERMINISTIC CORE ENGINE UNDER TEST (MIRRORS src/App.jsx EXACTLY)
// ============================================================================

const isMemberEligibleOnDay = (member, day) => {
  if (!member) return false;
  const d = Number(day) || 1;
  const join = Number(member.joinDay) || 1;
  const exit = member.exitDay === null || member.exitDay === undefined ? Infinity : Number(member.exitDay);
  return d >= join && d <= exit;
};

const isValidGmail = (email) => /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test((email || '').trim());

const isValidPhone = (phone) => {
  const digits = (phone || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
};

const computeEqualSplitPaise = (totalPaise, participantIds, payerId) => {
  if (!Array.isArray(participantIds) || participantIds.length === 0) return {};
  const uniqueIds = [...new Set(participantIds)];
  const count = uniqueIds.length;
  const base = Math.floor(totalPaise / count);
  const rem = totalPaise - base * count;

  const ordered = [...uniqueIds];
  const payerIdx = ordered.indexOf(payerId);
  if (payerIdx > 0) {
    ordered.splice(payerIdx, 1);
    ordered.unshift(payerId);
  }

  const shares = {};
  ordered.forEach((id, idx) => {
    shares[id] = base + (idx < rem ? 1 : 0);
  });
  return shares;
};

const computeTripFinancials = (trip) => {
  const memberStats = {};
  (trip.members || []).forEach((m) => {
    memberStats[m.id] = { ...m, paidPaise: 0, consumedPaise: 0, netPaise: 0 };
  });

  let totalTripPaise = 0;
  const rawPairwiseDebts = [];

  (trip.expenses || []).forEach((exp) => {
    const amt = Number(exp.amountPaise) || 0;
    totalTripPaise += amt;
    if (memberStats[exp.paidBy]) {
      memberStats[exp.paidBy].paidPaise += amt;
    }
    Object.entries(exp.sharesPaise || {}).forEach(([mId, share]) => {
      const s = Number(share) || 0;
      if (memberStats[mId]) {
        memberStats[mId].consumedPaise += s;
        if (mId !== exp.paidBy && s > 0) {
          rawPairwiseDebts.push({ from: mId, to: exp.paidBy, amountPaise: s });
        }
      }
    });
  });

  Object.values(memberStats).forEach((st) => {
    st.netPaise = st.paidPaise - st.consumedPaise;
  });

  const debtors = [];
  const creditors = [];
  Object.values(memberStats).forEach((st) => {
    if (st.netPaise < 0) debtors.push({ id: st.id, name: st.name, amountPaise: Math.abs(st.netPaise) });
    else if (st.netPaise > 0) creditors.push({ id: st.id, name: st.name, amountPaise: st.netPaise });
  });

  debtors.sort((a, b) => b.amountPaise - a.amountPaise);
  creditors.sort((a, b) => b.amountPaise - a.amountPaise);

  const simplifiedTransfers = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const d = debtors[i];
    const c = creditors[j];
    const settle = Math.min(d.amountPaise, c.amountPaise);
    if (settle > 0) {
      simplifiedTransfers.push({
        fromId: d.id,
        toId: c.id,
        amountPaise: settle,
      });
    }
    d.amountPaise -= settle;
    c.amountPaise -= settle;
    if (d.amountPaise === 0) i++;
    if (c.amountPaise === 0) j++;
  }

  return { memberStats, totalTripPaise, rawPairwiseDebts, simplifiedTransfers };
};

const analyzeMidTripExit = (trip, memberId, exitDay) => {
  const leavingMember = trip.members.find((m) => m.id === memberId);
  if (!leavingMember) return [];
  const numericExitDay = Number(exitDay);
  const impacted = [];

  trip.expenses.forEach((exp) => {
    const expDay = Number(exp.day) || 1;
    const oldShares = { ...(exp.sharesPaise || {}) };
    const totalAmt = Number(exp.amountPaise) || 0;

    if (expDay > numericExitDay && Object.prototype.hasOwnProperty.call(oldShares, memberId)) {
      const remainingIds = Object.keys(oldShares).filter((id) => id !== memberId);
      const isLeaverPayer = exp.paidBy === memberId;
      const newShares =
        remainingIds.length > 0
          ? computeEqualSplitPaise(totalAmt, remainingIds, exp.paidBy)
          : { [exp.paidBy]: totalAmt };

      impacted.push({
        expenseId: exp.id,
        day: expDay,
        isLeaverPayer,
        oldSharesPaise: oldShares,
        newSharesPaise: newShares,
        nextSplitType: isLeaverPayer && remainingIds.length > 0 ? 'rest' : exp.splitType,
      });
    }
  });

  return impacted;
};

// ============================================================================
// UNIT & INTEGRATION TEST SUITE (12 SCENARIOS)
// ============================================================================

test('1. Integer-paise equal split eliminates rounding drift on uneven bills', () => {
  const shares = computeEqualSplitPaise(100000, ['m1', 'm2', 'm3'], 'm1');
  assert.equal(shares.m1, 33334);
  assert.equal(shares.m2, 33333);
  assert.equal(shares.m3, 33333);
  assert.equal(shares.m1 + shares.m2 + shares.m3, 100000);
});

test('2. Late joiner is excluded from earlier days and included from joinDay onward', () => {
  const neha = { id: 'm4', name: 'Neha', joinDay: 4, exitDay: null };
  assert.equal(isMemberEligibleOnDay(neha, 1), false);
  assert.equal(isMemberEligibleOnDay(neha, 3), false);
  assert.equal(isMemberEligibleOnDay(neha, 4), true);
  assert.equal(isMemberEligibleOnDay(neha, 6), true);
});

test('3. Mid-trip early exit recalculates post-exit bills and preserves exact total', () => {
  const trip = {
    members: [
      { id: 'm1', name: 'Aman', joinDay: 1, exitDay: null },
      { id: 'm2', name: 'Riya', joinDay: 1, exitDay: null },
      { id: 'm3', name: 'Karan', joinDay: 1, exitDay: null },
    ],
    expenses: [
      { id: 'e1', day: 2, amountPaise: 30000, paidBy: 'm1', splitType: 'equal', sharesPaise: { m1: 10000, m2: 10000, m3: 10000 } },
      { id: 'e2', day: 5, amountPaise: 60000, paidBy: 'm1', splitType: 'equal', sharesPaise: { m1: 20000, m2: 20000, m3: 20000 } },
    ],
  };

  const impacted = analyzeMidTripExit(trip, 'm2', 3);
  assert.equal(impacted.length, 1);
  assert.equal(impacted[0].expenseId, 'e2');
  assert.deepEqual(impacted[0].newSharesPaise, { m1: 30000, m3: 30000 });
});

test('4. Early exit when leaver paid upfront preserves payer credit and converts to rest split', () => {
  const trip = {
    members: [
      { id: 'm1', name: 'Aman', joinDay: 1, exitDay: null },
      { id: 'm2', name: 'Riya', joinDay: 1, exitDay: null },
      { id: 'm3', name: 'Karan', joinDay: 1, exitDay: null },
    ],
    expenses: [
      { id: 'e-upfront', day: 5, amountPaise: 90000, paidBy: 'm2', splitType: 'equal', sharesPaise: { m1: 30000, m2: 30000, m3: 30000 } },
    ],
  };

  const impacted = analyzeMidTripExit(trip, 'm2', 3);
  assert.equal(impacted[0].isLeaverPayer, true);
  assert.equal(impacted[0].nextSplitType, 'rest');
  assert.deepEqual(impacted[0].newSharesPaise, { m1: 45000, m3: 45000 });

  const updatedTrip = {
    ...trip,
    expenses: [{ ...trip.expenses[0], sharesPaise: impacted[0].newSharesPaise, splitType: 'rest' }],
  };
  const fin = computeTripFinancials(updatedTrip);
  assert.equal(fin.memberStats.m2.netPaise, 90000);
  assert.equal(fin.memberStats.m1.netPaise, -45000);
  assert.equal(fin.memberStats.m3.netPaise, -45000);
});

test('5. Split Among Rest excludes payer from consumption while crediting payment', () => {
  const trip = {
    members: [
      { id: 'm1', name: 'Aman', joinDay: 1, exitDay: null },
      { id: 'm2', name: 'Riya', joinDay: 1, exitDay: null },
      { id: 'm3', name: 'Karan', joinDay: 1, exitDay: null },
    ],
    expenses: [
      { id: 'e-cab', day: 3, amountPaise: 150000, paidBy: 'm3', splitType: 'rest', sharesPaise: { m1: 75000, m2: 75000 } },
    ],
  };

  const fin = computeTripFinancials(trip);
  assert.equal(fin.memberStats.m3.netPaise, 150000);
  assert.equal(fin.memberStats.m1.netPaise, -75000);
  assert.equal(fin.memberStats.m2.netPaise, -75000);
});

test('6. Subset split only affects selected participants', () => {
  const trip = {
    members: [
      { id: 'm1', name: 'Aman', joinDay: 1, exitDay: null },
      { id: 'm2', name: 'Riya', joinDay: 1, exitDay: null },
      { id: 'm3', name: 'Karan', joinDay: 1, exitDay: null },
    ],
    expenses: [
      { id: 'e-sub', day: 2, amountPaise: 40000, paidBy: 'm1', splitType: 'equal', sharesPaise: { m1: 20000, m2: 20000 } },
    ],
  };

  const fin = computeTripFinancials(trip);
  assert.equal(fin.memberStats.m3.consumedPaise, 0);
  assert.equal(fin.memberStats.m3.netPaise, 0);
  assert.equal(fin.memberStats.m2.netPaise, -20000);
});

test('7. Payer included in split never owes their own share to themselves', () => {
  const trip = {
    members: [
      { id: 'm1', name: 'Aman', joinDay: 1, exitDay: null },
      { id: 'm2', name: 'Riya', joinDay: 1, exitDay: null },
    ],
    expenses: [
      { id: 'e1', day: 1, amountPaise: 100000, paidBy: 'm1', splitType: 'equal', sharesPaise: { m1: 50000, m2: 50000 } },
    ],
  };

  const fin = computeTripFinancials(trip);
  assert.equal(fin.simplifiedTransfers.length, 1);
  assert.deepEqual(fin.simplifiedTransfers[0], { fromId: 'm2', toId: 'm1', amountPaise: 50000 });
});

test('8. Circular debts (A -> B -> C -> A) cancel out completely in settlement', () => {
  const circularTrip = {
    members: [
      { id: 'A', name: 'Alice', joinDay: 1, exitDay: null },
      { id: 'B', name: 'Bob', joinDay: 1, exitDay: null },
      { id: 'C', name: 'Charlie', joinDay: 1, exitDay: null },
    ],
    expenses: [
      { id: 'c1', day: 1, amountPaise: 50000, paidBy: 'B', splitType: 'rest', sharesPaise: { A: 50000 } },
      { id: 'c2', day: 1, amountPaise: 50000, paidBy: 'C', splitType: 'rest', sharesPaise: { B: 50000 } },
      { id: 'c3', day: 1, amountPaise: 50000, paidBy: 'A', splitType: 'rest', sharesPaise: { C: 50000 } },
    ],
  };

  const fin = computeTripFinancials(circularTrip);
  assert.equal(fin.rawPairwiseDebts.length, 3);
  assert.equal(fin.simplifiedTransfers.length, 0);
});

test('9. Unequal circular debts simplify to at most N - 1 transfers', () => {
  const trip = {
    members: [
      { id: 'A', name: 'Alice', joinDay: 1, exitDay: null },
      { id: 'B', name: 'Bob', joinDay: 1, exitDay: null },
      { id: 'C', name: 'Charlie', joinDay: 1, exitDay: null },
    ],
    expenses: [
      { id: 'c1', day: 1, amountPaise: 80000, paidBy: 'B', splitType: 'rest', sharesPaise: { A: 80000 } },
      { id: 'c2', day: 1, amountPaise: 50000, paidBy: 'C', splitType: 'rest', sharesPaise: { B: 50000 } },
      { id: 'c3', day: 1, amountPaise: 30000, paidBy: 'A', splitType: 'rest', sharesPaise: { C: 30000 } },
    ],
  };

  const fin = computeTripFinancials(trip);
  assert.ok(fin.simplifiedTransfers.length <= 2);
  const totalSettled = fin.simplifiedTransfers.reduce((acc, t) => acc + t.amountPaise, 0);
  assert.equal(totalSettled, 50000);
});

test('10. Zero-sum invariant holds across complex multi-day multi-split trips', () => {
  const trip = {
    members: [
      { id: 'm1', name: 'Aman', joinDay: 1, exitDay: null },
      { id: 'm2', name: 'Riya', joinDay: 1, exitDay: null },
      { id: 'm3', name: 'Karan', joinDay: 1, exitDay: null },
      { id: 'm4', name: 'Neha', joinDay: 4, exitDay: null },
    ],
    expenses: [
      { id: 'e1', day: 1, amountPaise: 900000, paidBy: 'm1', splitType: 'equal', sharesPaise: { m1: 300000, m2: 300000, m3: 300000 } },
      { id: 'e2', day: 2, amountPaise: 240000, paidBy: 'm2', splitType: 'equal', sharesPaise: { m1: 80000, m2: 80000, m3: 80000 } },
      { id: 'e3', day: 4, amountPaise: 120000, paidBy: 'm3', splitType: 'equal', sharesPaise: { m1: 30000, m2: 30000, m3: 30000, m4: 30000 } },
      { id: 'e4', day: 5, amountPaise: 100000, paidBy: 'm1', splitType: 'equal', sharesPaise: { m1: 33334, m2: 33333, m3: 33333 } },
    ],
  };

  const fin = computeTripFinancials(trip);
  const netSum = Object.values(fin.memberStats).reduce((sum, m) => sum + m.netPaise, 0);
  assert.equal(netSum, 0);
});

test('11. Gmail and Phone validators enforce clean member onboarding rules', () => {
  assert.equal(isValidGmail('traveller@gmail.com'), true);
  assert.equal(isValidGmail('invalid@yahoo.com'), false);
  assert.equal(isValidPhone('+91 98765 43210'), true);
  assert.equal(isValidPhone('12345'), false);
});

test('12. Solo trip computes 100% personal spend with zero transfers', () => {
  const soloTrip = {
    members: [{ id: 's1', name: 'Solo Traveller', joinDay: 1, exitDay: null }],
    expenses: [
      { id: 'se1', day: 1, amountPaise: 450000, paidBy: 's1', splitType: 'equal', sharesPaise: { s1: 450000 } },
      { id: 'se2', day: 2, amountPaise: 120000, paidBy: 's1', splitType: 'equal', sharesPaise: { s1: 120000 } },
    ],
  };

  const fin = computeTripFinancials(soloTrip);
  assert.equal(fin.totalTripPaise, 570000);
  assert.equal(fin.memberStats.s1.netPaise, 0);
  assert.equal(fin.simplifiedTransfers.length, 0);
});
