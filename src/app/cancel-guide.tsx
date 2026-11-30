import { Ionicons } from '@expo/vector-icons';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { fonts, radius, spacing } from '../constants/theme';
import { CANCEL_ROUTES, CANCEL_TIPS, SERVICE_CANCEL_GUIDES } from '../data/cancelGuides';
import { findService } from '../data/services';
import { createStyles } from '../lib/styles';
import { usePreferences } from '../providers/PreferencesProvider';

// Pro: πού και πώς ακυρώνεις μια συνδρομή. Για λίγες γνωστές υπηρεσίες δείχνει και δικά τους βήματα.
export default function CancelGuideScreen() {
  const styles = useStyles();
  const { colors, t, isPro } = usePreferences();
  const { serviceId } = useLocalSearchParams<{ serviceId?: string }>();

  if (!isPro) return <Redirect href="/pro" />;

  const service = serviceId ? findService(serviceId) : undefined;
  const guide = serviceId ? SERVICE_CANCEL_GUIDES[serviceId] : undefined;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
          hitSlop={12}
        >
          <Ionicons name="close" size={26} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Text style={styles.title}>{t('cancel.title')}</Text>
          <Text style={styles.subtitle}>{t('cancel.subtitle')}</Text>
        </View>

        {guide && service && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t('cancel.serviceTitle', { name: service.name })}</Text>
            {guide.steps.map((step, index) => (
              <View key={step} style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.body}>{t(step)}</Text>
              </View>
            ))}
            {guide.note && <Text style={styles.note}>{t(guide.note)}</Text>}
            <Pressable
              onPress={() => Linking.openURL(guide.url)}
              accessibilityRole="link"
              style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
            >
              <Text style={styles.primaryText} numberOfLines={1}>
                {t('cancel.open', { name: service.name })}
              </Text>
              <Ionicons name="open-outline" size={18} color={colors.onAccent} />
            </Pressable>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t('cancel.whoTitle')}</Text>
          <Text style={styles.body}>{t('cancel.whoBody')}</Text>
        </View>

        <Text style={styles.sectionTitle}>{t('cancel.routesTitle')}</Text>
        <View style={styles.list}>
          {CANCEL_ROUTES.map((route, index) => (
            <View key={route.title} style={[styles.route, index > 0 && styles.divider]}>
              <View style={styles.routeHeader}>
                <View style={styles.iconWrap}>
                  <Ionicons name={route.icon} size={18} color={colors.accentBright} />
                </View>
                <Text style={styles.routeTitle}>{t(route.title)}</Text>
              </View>
              <Text style={styles.body}>{t(route.body)}</Text>
              {route.action && (
                <Pressable
                  onPress={() => route.action && Linking.openURL(route.action.url)}
                  accessibilityRole="link"
                  style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
                >
                  <Text style={styles.secondaryText}>{t(route.action.label)}</Text>
                  <Ionicons name="open-outline" size={16} color={colors.accentBright} />
                </Pressable>
              )}
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>{t('cancel.tipsTitle')}</Text>
        <View style={styles.card}>
          {CANCEL_TIPS.map((tip) => (
            <View key={tip} style={styles.step}>
              <Ionicons name="checkmark" size={16} color={colors.accentBright} style={styles.tipIcon} />
              <Text style={styles.body}>{t(tip)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
  intro: { gap: spacing.sm, marginBottom: spacing.sm },
  title: { color: colors.text, fontSize: 28, fontFamily: fonts.semibold, letterSpacing: -0.5 },
  subtitle: { color: colors.textMuted, fontSize: 15, fontFamily: fonts.regular, lineHeight: 22 },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontFamily: fonts.semibold,
    marginTop: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 18,
    gap: 12,
  },
  cardTitle: { color: colors.text, fontSize: 16, fontFamily: fonts.semibold },
  body: { flex: 1, color: colors.textMuted, fontSize: 14, fontFamily: fonts.regular, lineHeight: 21 },
  note: { color: colors.textMuted, fontSize: 13, fontFamily: fonts.regular, lineHeight: 19 },
  step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: { color: colors.text, fontSize: 12, fontFamily: fonts.medium },
  tipIcon: { marginTop: 3 },
  list: { backgroundColor: colors.surface, borderRadius: radius.lg, paddingHorizontal: 18 },
  route: { paddingVertical: 18, gap: 10 },
  divider: { borderTopWidth: 0.5, borderTopColor: colors.border },
  routeHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeTitle: { flex: 1, color: colors.text, fontSize: 15, fontFamily: fonts.medium },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    marginTop: 4,
    paddingHorizontal: spacing.md,
  },
  primaryText: { flexShrink: 1, color: colors.onAccent, fontSize: 15, fontFamily: fonts.semibold },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    minHeight: 44,
  },
  secondaryText: { color: colors.accentBright, fontSize: 14, fontFamily: fonts.medium },
  pressed: { opacity: 0.7 },
}));
