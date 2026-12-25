import { Redirect, router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { MonthSummaryCard } from '../../components/MonthSummaryCard';
import { NextPaymentSheet } from '../../components/NextPaymentSheet';
import { POOF_DURATION } from '../../components/PoofOut';
import { PriceIncreaseCard } from '../../components/PriceIncreaseCard';
import { ProBadge } from '../../components/ProCard';
import { SavingsTips } from '../../components/SavingsTips';
import { StillUsingCard } from '../../components/StillUsingCard';
import { UpcomingCharges } from '../../components/UpcomingCharges';
import { fonts, spacing } from '../../constants/theme';
import { getChargesSince, getPaidBetween, markChargesPaid } from '../../db/charges';
import {
  acceptIncrease,
  dismissIncrease,
  getPendingIncreases,
  type PriceChange,
} from '../../db/priceChanges';
import { getSettings, saveSetting } from '../../db/settings';
import { cancelSubscription, getSubscriptions, postponeReview } from '../../db/subscriptions';
import { notifyDataChanged, onDataChanged } from '../../lib/events';
import { hapticRemove, hapticSuccess } from '../../lib/haptics';
import { buildGreeting } from '../../lib/greeting';
import { getNextPaymentQuestion, type NextPayment, type NextPaymentQuestion } from '../../lib/payments';
import { syncReminders } from '../../lib/reminders';
import { getReviewWindowStart, pickReviewCandidate } from '../../lib/review';
import { createStyles } from '../../lib/styles';
import { getMonthLabel, getMonthRange, getMonthSummary } from '../../lib/summary';
import { usePreferences } from '../../providers/PreferencesProvider';
import type { Subscription } from '../../types/subscription';

export default function Home() {
  const db = useSQLiteContext();
  const styles = useStyles();
  const { t, language, countFullShared, isPro } = usePreferences();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [paid, setPaid] = useState(0);
  const [userName, setUserName] = useState('');
  const [onboardingDone, setOnboardingDone] = useState<boolean | null>(null);
  const [review, setReview] = useState<{ subscription: Subscription; cost: number } | null>(null);
  const [reviewRemoving, setReviewRemoving] = useState(false);
  const [increase, setIncrease] = useState<PriceChange | null>(null);
  const [increaseRemoving, setIncreaseRemoving] = useState(false);
  const [dismissedTips, setDismissedTips] = useState<string[]>([]);
  const [question, setQuestion] = useState<NextPaymentQuestion | null>(null);
  const closeQuestion = useCallback(() => setQuestion(null), []);

  const load = useCallback(async () => {
    const settings = await getSettings(db);
    setUserName(settings.userName);
    setOnboardingDone(settings.onboardingDone);
    setDismissedTips(settings.dismissedTips);
    if (!settings.onboardingDone) return;

    await syncReminders(db);
    const { from, to } = getMonthRange();
    const [loadedSubscriptions, paidThisMonth, increases] = await Promise.all([
      getSubscriptions(db),
      getPaidBetween(db, from, to),
      getPendingIncreases(db),
    ]);

    setSubscriptions(loadedSubscriptions);
    setPaid(paidThisMonth);
    setIncrease(increases[0] ?? null);
    setIncreaseRemoving(false);

    const candidate = pickReviewCandidate(loadedSubscriptions);
    const cost = candidate ? await getChargesSince(db, candidate.id, getReviewWindowStart()) : 0;
    setReview(candidate ? { subscription: candidate, cost } : null);
    setReviewRemoving(false);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  useEffect(() => onDataChanged(load), [load]);

  const savePaid = async (subscription: Subscription, next?: NextPayment) => {
    setQuestion(null);
    await markChargesPaid(db, [subscription.id], subscription.nextChargeDate, next);
    hapticSuccess();
    await syncReminders(db);
    await load();
  };

  const handleMarkPaid = (subscription: Subscription) => {
    const nextQuestion = getNextPaymentQuestion(subscription);
    if (nextQuestion) setQuestion(nextQuestion);
    else savePaid(subscription);
  };

  const keepReviewed = async (subscription: Subscription) => {
    setReview(null);
    await postponeReview(db, subscription.id);
    await load();
  };

  const cancelReviewed = (subscription: Subscription) =>
    Alert.alert(t('review.cancelTitle'), t('review.cancelMessage', { name: subscription.name }), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('review.cancelConfirm'),
        style: 'destructive',
        onPress: async () => {
          setReviewRemoving(true);
          hapticRemove();
          await new Promise((resolve) => setTimeout(resolve, POOF_DURATION));
          await cancelSubscription(db, subscription.id);
          await syncReminders(db);
          notifyDataChanged();
        },
      },
    ]);

  // «Ναι, το κρατάω»: η συνδρομή παίρνει τη νέα τιμή.
  const keepIncrease = async (change: PriceChange) => {
    setIncrease(null);
    await acceptIncrease(db, change);
    hapticSuccess();
    await syncReminders(db);
    notifyDataChanged();
  };

  const notChanged = async (change: PriceChange) => {
    setIncrease(null);
    await dismissIncrease(db, change.id);
    await syncReminders(db);
    await load();
  };

  const cancelIncreased = (subscription: Subscription, change: PriceChange) =>
    Alert.alert(t('review.cancelTitle'), t('review.cancelMessage', { name: subscription.name }), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('review.cancelConfirm'),
        style: 'destructive',
        onPress: async () => {
          setIncreaseRemoving(true);
          hapticRemove();
          await new Promise((resolve) => setTimeout(resolve, POOF_DURATION));
          await dismissIncrease(db, change.id);
          await cancelSubscription(db, subscription.id);
          await syncReminders(db);
          notifyDataChanged();
        },
      },
    ]);

  const dismissTip = async (id: string) => {
    const next = [...dismissedTips, id];
    setDismissedTips(next);
    await saveSetting(db, 'dismissedTips', next);
  };

  const openPaidHistory = () =>
    router.navigate({ pathname: '/history', params: { focus: 'charges' } });

  if (onboardingDone === null) return <View style={styles.screen} />;
  if (!onboardingDone) return <Redirect href="/welcome" />;

  const summary = getMonthSummary(subscriptions, paid, new Date(), countFullShared);
  const increasedSubscription = increase
    ? subscriptions.find((subscription) => subscription.id === increase.subscriptionId)
    : undefined;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View style={styles.header}>
          <Text style={styles.greeting}>{buildGreeting(userName, language)}</Text>
          <Text style={styles.title}>{t('home.title')}</Text>
        </View>
        {isPro && (
          <Animated.View entering={FadeIn.duration(300)}>
            <ProBadge id="homeProBadge" />
          </Animated.View>
        )}
      </View>

      <MonthSummaryCard
        monthLabel={getMonthLabel(new Date(), language)}
        total={summary.total}
        paid={summary.paid}
        subscriptionCount={summary.count}
        onPaidPress={openPaidHistory}
      />

      <UpcomingCharges subscriptions={subscriptions} onMarkPaid={handleMarkPaid} />

      {question && (
        <NextPaymentSheet
          question={question}
          onSelect={(next) => savePaid(question.subscription, next)}
          onClose={closeQuestion}
        />
      )}

      {isPro && increasedSubscription && increase && (
        <PriceIncreaseCard
          key={`price-${increase.id}`}
          subscription={increasedSubscription}
          change={increase}
          removing={increaseRemoving}
          onKeep={() => keepIncrease(increase)}
          onCancel={() => cancelIncreased(increasedSubscription, increase)}
          onNotChanged={() => notChanged(increase)}
        />
      )}

      {review && (
        <StillUsingCard
          key={review.subscription.id}
          subscription={review.subscription}
          lastMonthsCost={review.cost}
          removing={reviewRemoving}
          onKeep={() => keepReviewed(review.subscription)}
          onCancel={() => cancelReviewed(review.subscription)}
        />
      )}

      <SavingsTips
        subscriptions={subscriptions}
        dismissed={dismissedTips}
        onDismiss={dismissTip}
      />
    </ScrollView>
  );
}

const useStyles = createStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: 80,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  header: { flex: 1, gap: spacing.xs },
  greeting: { color: colors.textMuted, fontSize: 15, fontFamily: fonts.regular },
  title: { color: colors.text, fontSize: 30, fontFamily: fonts.semibold, letterSpacing: -0.5 },
}));