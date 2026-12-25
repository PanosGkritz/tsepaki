import type { Subscription } from '../types/subscription';
import { addCycle, getDayOfMonth, toIsoDate } from './dates';

export type NextPayment = { date: string; billingDay: number };

export type NextPaymentQuestion = {
  subscription: Subscription;
  usual: NextPayment;
  fromToday: NextPayment;
};

export const toNextPayment = (iso: string): NextPayment => ({
  date: iso,
  billingDay: getDayOfMonth(iso),
});

// Όταν πληρώνεις άλλη μέρα από την κανονική, η επόμενη μπορεί να μείνει στη μέρα της (κινητό, ενοίκιο)
// ή να μετρήσει από σήμερα (γυμναστήριο). Δεν το ξέρουμε, οπότε ρωτάμε. null: δεν χρειάζεται ερώτηση.
export const getNextPaymentQuestion = (
  subscription: Subscription,
  today = new Date(),
): NextPaymentQuestion | null => {
  const todayIso = toIsoDate(today);
  const { nextChargeDate, cycle } = subscription;
  if (nextChargeDate === todayIso) return null;

  const billingDay = subscription.billingDay ?? getDayOfMonth(nextChargeDate);
  const usual: NextPayment = { date: addCycle(nextChargeDate, cycle, billingDay), billingDay };
  const fromToday: NextPayment = {
    date: addCycle(todayIso, cycle),
    billingDay: getDayOfMonth(todayIso),
  };

  return { subscription, usual, fromToday };
};
