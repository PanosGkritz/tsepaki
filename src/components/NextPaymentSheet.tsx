import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useEffect, useState } from 'react';
import { AppState, Modal, Platform, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fonts, radius, spacing } from '../constants/theme';
import { LOCALES } from '../i18n';
import { formatChargeDay, parseIsoDate, toIsoDate } from '../lib/dates';
import { toNextPayment, type NextPayment, type NextPaymentQuestion } from '../lib/payments';
import { createStyles } from '../lib/styles';
import { usePreferences } from '../providers/PreferencesProvider';

type NextPaymentSheetProps = {
  question: NextPaymentQuestion;
  onSelect: (next: NextPayment) => void;
  onClose: () => void;
};

// Η επόμενη πληρωμή είναι πάντα μετά από αυτή που σημειώνεις και μετά από σήμερα.
const getFirstAllowedDay = (chargeDate: string) => {
  const todayIso = toIsoDate(new Date());
  const day = parseIsoDate(chargeDate > todayIso ? chargeDate : todayIso);
  day.setDate(day.getDate() + 1);
  return day;
};

export const NextPaymentSheet = ({ question, onSelect, onClose }: NextPaymentSheetProps) => {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { colors, isDark, t, language } = usePreferences();
  const { subscription, usual, fromToday } = question;
  const firstAllowedDay = getFirstAllowedDay(subscription.nextChargeDate);
  const [isPicking, setIsPicking] = useState(false);
  const [pickedDate, setPickedDate] = useState(() => {
    const usualDate = parseIsoDate(usual.date);
    return usualDate > firstAllowedDay ? usualDate : firstAllowedDay;
  });

  // Στο iPhone ένα ανοιχτό παράθυρο μπορεί να εμποδίσει την οθόνη κλειδώματος, οπότε κλείνει.
  useEffect(() => {
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'background') onClose();
    });
    return () => listener.remove();
  }, [onClose]);

  const onDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'ios') {
      if (date) setPickedDate(date);
      return;
    }
    // Στο Android το «OK» του ημερολογίου είναι ήδη η επιβεβαίωση.
    setIsPicking(false);
    if (event.type === 'set' && date) onSelect(toNextPayment(toIsoDate(date)));
  };

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={t('common.cancel')}
          style={styles.backdrop}
        />

        <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.md }]}>
          <View style={styles.header}>
            <Text style={styles.title}>{t('nextPayment.title')}</Text>
            <Text style={styles.message}>
              {t('nextPayment.message', {
                name: subscription.name,
                day: formatChargeDay(subscription.nextChargeDate, language),
              })}
            </Text>
          </View>

          <OptionButton
            title={formatChargeDay(usual.date, language)}
            subtitle={t('nextPayment.usual')}
            onPress={() => onSelect(usual)}
          />
          <OptionButton
            title={formatChargeDay(fromToday.date, language)}
            subtitle={t(
              subscription.cycle === 'yearly'
                ? 'nextPayment.fromTodayYearly'
                : 'nextPayment.fromTodayMonthly',
            )}
            onPress={() => onSelect(fromToday)}
          />

          {isPicking && Platform.OS === 'ios' ? (
            <>
              <DateTimePicker
                value={pickedDate}
                mode="date"
                display="spinner"
                minimumDate={firstAllowedDay}
                locale={LOCALES[language]}
                themeVariant={isDark ? 'dark' : 'light'}
                textColor={colors.text}
                onChange={onDateChange}
                style={styles.spinner}
              />
              <Pressable
                onPress={() => onSelect(toNextPayment(toIsoDate(pickedDate)))}
                accessibilityRole="button"
                style={({ pressed }) => [styles.confirm, pressed && styles.pressed]}
              >
                <Text style={styles.confirmText}>
                  {t('nextPayment.confirm', {
                    day: formatChargeDay(toIsoDate(pickedDate), language),
                  })}
                </Text>
              </Pressable>
            </>
          ) : (
            <OptionButton title={t('nextPayment.other')} onPress={() => setIsPicking(true)} />
          )}

          {isPicking && Platform.OS !== 'ios' && (
            <DateTimePicker
              value={pickedDate}
              mode="date"
              minimumDate={firstAllowedDay}
              onChange={onDateChange}
            />
          )}

          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}
          >
            <Text style={styles.cancelText}>{t('common.cancel')}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

type OptionButtonProps = { title: string; subtitle?: string; onPress: () => void };

const OptionButton = ({ title, subtitle, onPress }: OptionButtonProps) => {
  const styles = useStyles();
  const { colors } = usePreferences();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.option, pressed && styles.pressed]}
    >
      <View style={styles.optionInfo}>
        <Text style={styles.optionTitle}>{title}</Text>
        {subtitle && <Text style={styles.optionSubtitle}>{subtitle}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
};

const useStyles = createStyles((colors) => ({
  container: { flex: 1, justifyContent: 'flex-end' },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  header: { gap: spacing.xs, marginBottom: spacing.sm },
  title: { color: colors.text, fontSize: 18, fontFamily: fonts.semibold },
  message: { color: colors.textMuted, fontSize: 14, fontFamily: fonts.regular, lineHeight: 20 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 60,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceRaised,
  },
  optionInfo: { flex: 1, gap: 2 },
  optionTitle: { color: colors.text, fontSize: 15, fontFamily: fonts.medium },
  optionSubtitle: { color: colors.textMuted, fontSize: 13, fontFamily: fonts.regular },
  spinner: { height: 160 },
  confirm: {
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: { color: colors.onAccent, fontSize: 15, fontFamily: fonts.semibold },
  cancel: { height: 48, alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: colors.textMuted, fontSize: 15, fontFamily: fonts.medium },
  pressed: { opacity: 0.7 },
}));
