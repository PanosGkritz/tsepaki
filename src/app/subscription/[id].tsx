import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { NextPaymentSheet } from '../../components/NextPaymentSheet';
import { PriceHistory } from '../../components/PriceHistory';
import { ProBadge } from '../../components/ProCard';
import { SharePayments } from '../../components/SharePayments';
import { SubscriptionForm } from '../../components/SubscriptionForm';
import { fonts, radius, spacing } from '../../constants/theme';
import { findService } from '../../data/services';
import { getSubscriptionTotals, markChargesPaid } from '../../db/charges';
import {
  cancelSubscription,
  deleteSubscription,
  getSubscription,
  updateSubscription,
} from '../../db/subscriptions';
import type { Language, Translate } from '../../i18n';
import { daysUntil, formatChargeDay, parseIsoDate } from '../../lib/dates';
import { notifyDataChanged } from '../../lib/events';
import { formatEuro } from '../../lib/format';
import { hapticRemove, hapticSuccess } from '../../lib/haptics';
import { getNextPaymentQuestion, type NextPayment, type NextPaymentQuestion } from '../../lib/payments';
import { syncReminders } from '../../lib/reminders';
import { getMonthName, toAccusative } from '../../lib/stats';
import { createStyles } from '../../lib/styles';
import { usePreferences } from '../../providers/PreferencesProvider';
import type { NewSubscription, Subscription } from '../../types/subscription';

const EARLY_PAYMENT_DAYS = 3;

type Totals = Awaited<ReturnType<typeof getSubscriptionTotals>>;

const describeTotals = (totals: Totals, t: Translate, language: Language) => {
  if (totals.count === 0 || !totals.firstDate) return t('edit.totalsNone');

  const firstDate = parseIsoDate(totals.firstDate);
  const monthName = getMonthName(firstDate, language);
  const since = `${language === 'el' ? toAccusative(monthName) : monthName} ${firstDate.getFullYear()}`;

  return totals.count === 1
    ? t('edit.totalsOne', { since })
    : t('edit.totalsMany', { count: totals.count, since });
};

export default function EditSubscription() {
  const db = useSQLiteContext();
  const styles = useStyles();
  const { colors, t, language, isPro } = usePreferences();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [totals, setTotals] = useState<Totals | null>(null);
  const [question, setQuestion] = useState<NextPaymentQuestion | null>(null);
  const closeQuestion = useCallback(() => setQuestion(null), []);

  useEffect(() => {
    getSubscription(db, id).then(setSubscription);
    getSubscriptionTotals(db, id).then(setTotals);
  }, [db, id]);

  if (!subscription) return <View style={styles.screen} />;

  const service = subscription.serviceId ? findService(subscription.serviceId) : undefined;
  const daysToCharge = daysUntil(subscription.nextChargeDate);
  const canMarkPaid =
    subscription.paymentMode === 'manual' && daysToCharge <= EARLY_PAYMENT_DAYS;

  const finish = async () => {
    await syncReminders(db);
    notifyDataChanged();
    router.back();
  };

  const handleSubmit = async (values: NewSubscription) => {
    await updateSubscription(db, subscription.id, values);
    await finish();
  };

  const savePaid = async (next?: NextPayment) => {
    setQuestion(null);
    await markChargesPaid(db, [subscription.id], subscription.nextChargeDate, next);
    hapticSuccess();
    await finish();
  };

  // Μετά την πληρωμή η σελίδα κλείνει, οπότε οι αλλαγές πρέπει να έχουν αποθηκευτεί.
  const handleMarkPaid = (hasUnsavedChanges: boolean) => {
    if (hasUnsavedChanges) {
      Alert.alert(t('unsaved.saveFirstTitle'), t('unsaved.saveFirstMessage'));
      return;
    }
    const nextQuestion = getNextPaymentQuestion(subscription);
    if (nextQuestion) setQuestion(nextQuestion);
    else savePaid();
  };

  const confirmCancel = (allowLeaving: () => void) =>
    Alert.alert(t('edit.cancelTitle'), t('edit.cancelMessage'), [
      { text: t('edit.cancelNo'), style: 'cancel' },
      {
        text: t('edit.cancelYes'),
        onPress: async () => {
          allowLeaving();
          await cancelSubscription(db, subscription.id);
          hapticRemove();
          await finish();
        },
      },
    ]);

  const confirmDelete = (allowLeaving: () => void) =>
    Alert.alert(t('edit.deleteTitle'), t('edit.deleteMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('edit.delete'),
        style: 'destructive',
        onPress: async () => {
          allowLeaving();
          await deleteSubscription(db, subscription.id);
          hapticRemove();
          await finish();
        },
      },
    ]);

  return (
    <SubscriptionForm
      title={t('form.titleEdit')}
      submitLabel={t('form.submitEdit')}
      service={service}
      initial={subscription}
      onSubmit={handleSubmit}
      footer={({ hasUnsavedChanges, allowLeaving }) => (
        <View style={styles.footer}>
          {canMarkPaid && (
            <Pressable
              onPress={() => handleMarkPaid(hasUnsavedChanges)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.paidButton, pressed && styles.pressed]}
            >
              <Ionicons name="checkmark-circle-outline" size={20} color={colors.accentBright} />
              <Text style={styles.paidText}>
                {t('edit.markPaid', {
                  day: formatChargeDay(subscription.nextChargeDate, language),
                })}
              </Text>
            </Pressable>
          )}

          {subscription.share && !subscription.share.payer && (
            <SharePayments subscription={subscription} />
          )}

          <PriceHistory subscription={subscription} />

          {totals && (
            <View style={styles.totalsCard}>
              <Text style={styles.totalsLabel}>{t('edit.totalsLabel')}</Text>
              <Text style={styles.totalsAmount}>{formatEuro(totals.total, language)}</Text>
              <Text style={styles.totalsCaption}>{describeTotals(totals, t, language)}</Text>
            </View>
          )}

          <Pressable
            onPress={() =>
              isPro
                ? router.push({
                    pathname: '/cancel-guide',
                    params: subscription.serviceId ? { serviceId: subscription.serviceId } : {},
                  })
                : router.push('/pro')
            }
            accessibilityRole="button"
            style={({ pressed }) => [styles.guideButton, pressed && styles.pressed]}
          >
            <Ionicons name="exit-outline" size={20} color={colors.textMuted} />
            <Text style={styles.actionText}>{t('cancel.entry')}</Text>
            {!isPro && <ProBadge id="cancelGuideBadge" />}
          </Pressable>

          <View style={styles.actions}>
            <Pressable
              onPress={() => confirmCancel(allowLeaving)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
            >
              <Text style={styles.actionText}>{t('edit.cancelled')}</Text>
            </Pressable>

            <Pressable
              onPress={() => confirmDelete(allowLeaving)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
            >
              <Text style={styles.deleteText}>{t('edit.delete')}</Text>
            </Pressable>
          </View>

          {question && (
            <NextPaymentSheet question={question} onSelect={savePaid} onClose={closeQuestion} />
          )}
        </View>
      )}
    />
  );
}

const useStyles = createStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.background },
  footer: { gap: spacing.md },
  paidButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  paidText: { color: colors.accentBright, fontSize: 15, fontFamily: fonts.semibold },
  totalsCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 18,
    gap: 2,
  },
  totalsLabel: { color: colors.textMuted, fontSize: 13, fontFamily: fonts.medium },
  totalsAmount: {
    color: colors.text,
    fontSize: 26,
    fontFamily: fonts.semibold,
    letterSpacing: -0.5,
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  totalsCaption: { color: colors.textMuted, fontSize: 13, fontFamily: fonts.regular },
  guideButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  actions: { flexDirection: 'row', gap: spacing.sm },
  actionButton: {
    flex: 1,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
  actionText: { color: colors.text, fontSize: 15, fontFamily: fonts.medium },
  deleteText: { color: colors.warning, fontSize: 15, fontFamily: fonts.medium },
}));