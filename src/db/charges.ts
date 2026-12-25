import type { SQLiteDatabase } from 'expo-sqlite';
import type { CalendarItem } from '../lib/calendar';
import { addCycle, getDayOfMonth, toIsoDate } from '../lib/dates';
import type { NextPayment } from '../lib/payments';
import { getMyCost } from '../lib/share';
import { getSubscriptions, toPaymentMode } from './subscriptions';

type ChargeJoinRow = {
  charge_id: number;
  charge_date: string;
  amount_cents: number;
  subscription_id: string;
  name: string;
  cycle: string;
  next_charge_date: string;
  color: string;
  category: string;
  service_id: string | null;
  domain: string | null;
  payment_mode: string;
};

// Στις κοινές καταγράφεται το δικό σου μερίδιο: αυτό βγαίνει τελικά από την τσέπη σου.
const recordCharge = async (
  db: SQLiteDatabase,
  subscriptionId: string,
  price: number,
  chargeDate: string,
) => {
  await db.runAsync(
    `INSERT OR IGNORE INTO charges (subscription_id, amount_cents, charge_date)
     VALUES (?, ?, ?)`,
    subscriptionId,
    Math.round(price * 100),
    chargeDate,
  );
};

const moveNextChargeDate = async (
  db: SQLiteDatabase,
  subscriptionId: string,
  fromDate: string,
  toDate: string,
  billingDay = getDayOfMonth(fromDate),
) => {
  await db.runAsync(
    `UPDATE subscriptions SET next_charge_date = ?, billing_day = ?
     WHERE id = ? AND next_charge_date = ?`,
    toDate,
    billingDay,
    subscriptionId,
    fromDate,
  );
};

export const processDueCharges = async (db: SQLiteDatabase, today = new Date()) => {
  const todayIso = toIsoDate(today);
  const subscriptions = await getSubscriptions(db);

  for (const subscription of subscriptions) {
    // Η δωρεάν δοκιμή που έληξε χωρίς ακύρωση γίνεται κανονική συνδρομή.
    if (subscription.isTrial && subscription.nextChargeDate < todayIso) {
      await db.runAsync('UPDATE subscriptions SET is_trial = 0 WHERE id = ?', subscription.id);
    }

    // Όσες πληρώνει ο χρήστης μόνος του καταγράφονται μόνο όταν πατήσει «Πλήρωσα».
    if (subscription.paymentMode === 'manual') continue;

    let nextDate = subscription.nextChargeDate;
    if (nextDate >= todayIso) continue;

    while (nextDate < todayIso) {
      await recordCharge(db, subscription.id, getMyCost(subscription), nextDate);
      nextDate = addCycle(nextDate, subscription.cycle, subscription.billingDay);
    }

    await moveNextChargeDate(
      db,
      subscription.id,
      subscription.nextChargeDate,
      nextDate,
      subscription.billingDay,
    );
  }
};

// Χωρίς next, η επόμενη πληρωμή μένει στη μέρα που είναι πάντα.
export const markChargesPaid = async (
  db: SQLiteDatabase,
  subscriptionIds: string[],
  chargeDate: string,
  next?: NextPayment,
) => {
  const subscriptions = await getSubscriptions(db);

  for (const subscription of subscriptions) {
    if (!subscriptionIds.includes(subscription.id)) continue;
    if (subscription.nextChargeDate !== chargeDate) continue;

    await recordCharge(db, subscription.id, getMyCost(subscription), chargeDate);
    await moveNextChargeDate(
      db,
      subscription.id,
      chargeDate,
      next?.date ?? addCycle(chargeDate, subscription.cycle, subscription.billingDay),
      next?.billingDay ?? subscription.billingDay,
    );
  }
};

export const getPaidBetween = async (db: SQLiteDatabase, fromIso: string, toIso: string) => {
  const row = await db.getFirstAsync<{ total: number | null }>(
    'SELECT SUM(amount_cents) AS total FROM charges WHERE charge_date >= ? AND charge_date <= ?',
    fromIso,
    toIso,
  );
  return (row?.total ?? 0) / 100;
};

export const getSubscriptionTotals = async (db: SQLiteDatabase, subscriptionId: string) => {
  const row = await db.getFirstAsync<{
    total: number | null;
    count: number;
    first_date: string | null;
  }>(
    `SELECT SUM(amount_cents) AS total, COUNT(*) AS count, MIN(charge_date) AS first_date
     FROM charges WHERE subscription_id = ?`,
    subscriptionId,
  );

  return {
    total: (row?.total ?? 0) / 100,
    count: row?.count ?? 0,
    firstDate: row?.first_date ?? null,
  };
};

export const getChargedItems = async (db: SQLiteDatabase, fromIso: string, toIso: string) => {
  const rows = await db.getAllAsync<ChargeJoinRow>(
    `SELECT c.id AS charge_id, c.charge_date, c.amount_cents,
            s.id AS subscription_id, s.name, s.cycle, s.next_charge_date,
            s.color, s.category, s.service_id, s.domain, s.payment_mode
     FROM charges c
     JOIN subscriptions s ON s.id = c.subscription_id
     WHERE c.charge_date >= ? AND c.charge_date <= ?
     ORDER BY c.charge_date ASC`,
    fromIso,
    toIso,
  );

  return rows.map(
    (row): CalendarItem => ({
      key: `charge-${row.charge_id}`,
      date: row.charge_date,
      amount: row.amount_cents / 100,
      status: 'paid',
      subscription: {
        id: row.subscription_id,
        name: row.name,
        price: row.amount_cents / 100,
        cycle: row.cycle === 'yearly' ? 'yearly' : 'monthly',
        nextChargeDate: row.next_charge_date,
        color: row.color,
        category: row.category,
        paymentMode: toPaymentMode(row.payment_mode),
        serviceId: row.service_id ?? undefined,
        domain: row.domain ?? undefined,
      },
    }),
  );
};
export const getChargesSince = async (db: SQLiteDatabase, subscriptionId: string, fromIso: string) => {
  const row = await db.getFirstAsync<{ total: number | null }>(
    'SELECT SUM(amount_cents) AS total FROM charges WHERE subscription_id = ? AND charge_date >= ?',
    subscriptionId,
    fromIso,
  );
  return (row?.total ?? 0) / 100;
};

export const getRecentChargeDates = async (db: SQLiteDatabase, subscriptionId: string, limit = 3) => {
  const rows = await db.getAllAsync<{ charge_date: string }>(
    'SELECT charge_date FROM charges WHERE subscription_id = ? ORDER BY charge_date DESC LIMIT ?',
    subscriptionId,
    limit,
  );
  return rows.map((row) => row.charge_date);
};
