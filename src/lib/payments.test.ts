import { describe, expect, it } from '@jest/globals';
import type { Subscription } from '../types/subscription';
import { addCycle } from './dates';
import { getNextPaymentQuestion } from './payments';
import { getMonthDivider } from './upcoming';

const gym: Subscription = {
  id: 'gym',
  name: 'Gym',
  price: 35,
  cycle: 'monthly',
  nextChargeDate: '2026-12-06',
  billingDay: 6,
  color: '#E8590C',
  category: 'activities',
  paymentMode: 'manual',
};

describe('addCycle', () => {
  it('returns to the 31st after a shorter month', () => {
    const february = addCycle('2027-01-31', 'monthly', 31);
    expect(february).toBe('2027-02-28');
    expect(addCycle(february, 'monthly', 31)).toBe('2027-03-31');
  });
});

describe('getNextPaymentQuestion', () => {
  it('does not ask when paid on the day', () => {
    expect(getNextPaymentQuestion(gym, new Date(2026, 11, 6))).toBeNull();
  });

  it('offers the usual day or a month from today when paid late', () => {
    expect(getNextPaymentQuestion(gym, new Date(2026, 11, 8))).toEqual({
      subscription: gym,
      usual: { date: '2027-01-06', billingDay: 6 },
      fromToday: { date: '2027-01-08', billingDay: 8 },
    });
  });

  it('keeps the 31st as the usual day', () => {
    const rent = { ...gym, nextChargeDate: '2027-02-28', billingDay: 31 };
    expect(getNextPaymentQuestion(rent, new Date(2027, 2, 2))?.usual).toEqual({
      date: '2027-03-31',
      billingDay: 31,
    });
  });
});

describe('getMonthDivider', () => {
  const today = new Date(2026, 11, 25);

  it('has no divider for this month or overdue payments', () => {
    expect(getMonthDivider('2026-11-30', undefined, today)).toBeNull();
    expect(getMonthDivider('2026-12-28', '2026-11-30', today)).toBeNull();
  });

  it('marks only the first charge of each later month', () => {
    expect(getMonthDivider('2027-01-02', '2026-12-28', today)).toBe('next');
    expect(getMonthDivider('2027-01-09', '2027-01-02', today)).toBeNull();
    expect(getMonthDivider('2027-08-01', '2027-01-09', today)).toBe('later');
  });

  it('repeats the divider at the start of a new page', () => {
    expect(getMonthDivider('2027-01-09', undefined, today)).toBe('next');
  });
});
