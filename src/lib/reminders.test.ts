import { describe, expect, it } from '@jest/globals';
import type { Subscription } from '../types/subscription';
import { addMonths } from './dates';
import { buildReminders } from './reminders';

const settings = {
  reminderDays: [1],
  reminderHour: 10,
  reminderMinute: 0,
  yearlyReminder: false,
  language: 'el' as const,
};

const netflix: Subscription = {
  id: 'netflix',
  name: 'Netflix',
  price: 13.99,
  cycle: 'monthly',
  nextChargeDate: '2026-12-05',
  color: '#E50914',
  category: 'streaming',
  paymentMode: 'auto',
};

const chargeReminderIds = (subscriptions: Subscription[], now: Date) =>
  buildReminders(subscriptions, settings, now)
    .map((reminder) => reminder.id)
    .filter((id) => !id.startsWith('weekly'));

describe('buildReminders', () => {
  const now = new Date(2026, 11, 1, 9, 0);

  it('keeps reminding for the next months, even if the app is not opened', () => {
    expect(chargeReminderIds([netflix], now)).toEqual(['2026-12-05-1', '2027-01-05-1', '2027-02-05-1']);
  });

  it('reminds only for the next payment of a manual subscription', () => {
    const gym: Subscription = { ...netflix, id: 'gym', name: 'Gym', paymentMode: 'manual' };
    expect(chargeReminderIds([gym], now)).toEqual(['2026-12-05-1']);
  });

  it('still reminds for a yearly charge further away than the horizon', () => {
    const yearly: Subscription = { ...netflix, cycle: 'yearly', nextChargeDate: '2027-08-01' };
    expect(chargeReminderIds([yearly], now)).toEqual(['2027-08-01-1']);
  });

  it('skips reminders whose time has already passed', () => {
    expect(chargeReminderIds([netflix], new Date(2026, 11, 4, 11, 0))).toEqual([
      '2027-01-05-1',
      '2027-02-05-1',
    ]);
  });
});

describe('addMonths', () => {
  it('moves to the last day of a shorter month', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2028-01-31', 1)).toBe('2028-02-29');
  });

  it('keeps the day across a year change', () => {
    expect(addMonths('2026-12-15', 1)).toBe('2027-01-15');
  });
});
