import { addMonths, toIsoDate } from './dates';

const toMonth = (iso: string) => iso.slice(0, 7);

// Ποιο διαχωριστικό μπαίνει πριν από μια χρέωση. Για τον τρέχοντα μήνα (και όσες εκκρεμούν) κανένα.
export const getMonthDivider = (
  chargeDate: string,
  previousDate: string | undefined,
  today = new Date(),
): 'next' | 'later' | null => {
  const month = toMonth(chargeDate);
  const todayIso = toIsoDate(today);
  if (month <= toMonth(todayIso)) return null;
  if (previousDate && toMonth(previousDate) === month) return null;
  return month === toMonth(addMonths(todayIso, 1)) ? 'next' : 'later';
};
