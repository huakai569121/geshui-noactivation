import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle, TextStyle } from 'react-native';
import { colors, radii, spacing } from '../theme';

export function Screen({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.screen, style]}>{children}</View>;
}

export function PageHeader({ title, onBack, right }: { title: string; onBack?: () => void; right?: React.ReactNode }) {
  return (
    <View style={s.header}>
      {onBack ? (
        <Pressable onPress={onBack} style={s.headerBtn} hitSlop={10}>
          <Text style={s.headerBack}>‹ 返回</Text>
        </Pressable>
      ) : (
        <View style={s.headerBtn} />
      )}
      <Text style={s.headerTitle} numberOfLines={1}>{title}</Text>
      <View style={s.headerRight}>{right}</View>
    </View>
  );
}

export function Card({ children, style, onPress }: { children: React.ReactNode; style?: ViewStyle; onPress?: () => void }) {
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [s.card, pressed && s.cardPressed, style]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[s.card, style]}>{children}</View>;
}

export function Notice({ kind = 'info', children }: { kind?: 'info' | 'warn' | 'success'; children: React.ReactNode }) {
  const tone = kind === 'warn' ? s.noticeWarn : kind === 'success' ? s.noticeSuccess : s.noticeInfo;
  return <View style={[s.notice, tone]}>{children}</View>;
}

export function PrimaryButton({ label, onPress, disabled, style }: { label: string; onPress?: () => void; disabled?: boolean; style?: ViewStyle }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [s.btnPrimary, pressed && s.pressed, disabled && s.btnDisabled, style]}
    >
      <Text style={s.btnPrimaryText}>{label}</Text>
    </Pressable>
  );
}

export function GhostButton({ label, onPress, style }: { label: string; onPress?: () => void; style?: ViewStyle }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.btnGhost, pressed && s.pressed, style]}>
      <Text style={s.btnGhostText}>{label}</Text>
    </Pressable>
  );
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { label: string; value: T }[];
  onChange: (v: T) => void;
}) {
  return (
    <View style={s.segment}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable key={o.value} onPress={() => onChange(o.value)} style={[s.segmentItem, active && s.segmentItemActive]}>
            <Text style={[s.segmentText, active && s.segmentTextActive]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Row({ label, value, onPress }: { label: string; value?: string; onPress?: () => void }) {
  const body = (
    <View style={s.row}>
      <Text style={s.rowLabel}>{label}</Text>
      <View style={s.rowRight}>
        <Text style={s.rowValue} numberOfLines={1}>{value ?? ''}</Text>
        {onPress ? <Text style={s.rowChevron}>›</Text> : null}
      </View>
    </View>
  );
  return onPress ? (
    <Pressable onPress={onPress} style={({ pressed }) => [pressed && s.pressed]}>{body}</Pressable>
  ) : (
    body
  );
}

export function Tag({ label, tone = 'primary' }: { label: string; tone?: 'primary' | 'success' | 'warn' | 'mute' }) {
  const map = {
    primary: [s.tagPrimary, s.tagPrimaryText],
    success: [s.tagSuccess, s.tagSuccessText],
    warn: [s.tagWarn, s.tagWarnText],
    mute: [s.tagMute, s.tagMuteText],
  } as const;
  const [box, text] = map[tone];
  return (
    <View style={[s.tag, box]}>
      <Text style={[s.tagText, text]}>{label}</Text>
    </View>
  );
}

export function EmptyState({ label, hint }: { label: string; hint?: string }) {
  return (
    <View style={s.empty}>
      <Text style={s.emptyText}>{label}</Text>
      {hint ? <Text style={s.emptyHint}>{hint}</Text> : null}
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: spacing.page,
    paddingTop: 46,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  headerBtn: { width: 64, justifyContent: 'center' },
  headerBack: { color: colors.primary, fontSize: 15 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '600', color: colors.text },
  headerRight: { width: 64, alignItems: 'flex-end' },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.card,
    padding: spacing.card,
    marginBottom: spacing.gap,
  },
  cardPressed: { opacity: 0.7 },

  notice: { borderRadius: radii.card, padding: 12, marginBottom: spacing.gap, borderWidth: 1 },
  noticeInfo: { backgroundColor: colors.primarySoft, borderColor: '#CFE0FC' },
  noticeWarn: { backgroundColor: colors.warnSoft, borderColor: '#F2E2C0' },
  noticeSuccess: { backgroundColor: colors.successSoft, borderColor: '#C6E9D8' },

  btnPrimary: {
    backgroundColor: colors.primary,
    borderRadius: radii.button,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  btnDisabled: { backgroundColor: '#B9C6DC' },
  btnGhost: {
    backgroundColor: colors.card,
    borderRadius: radii.button,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  btnGhostText: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.7 },

  segment: { flexDirection: 'row', backgroundColor: '#E9ECF1', borderRadius: radii.button, padding: 3, marginBottom: spacing.gap },
  segmentItem: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: radii.button - 2 },
  segmentItemActive: { backgroundColor: colors.card },
  segmentText: { fontSize: 14, color: colors.textSub },
  segmentTextActive: { color: colors.primary, fontWeight: '600' },

  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  rowLabel: { fontSize: 15, color: colors.text },
  rowRight: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  rowValue: { fontSize: 14, color: colors.textSub, maxWidth: 200 },
  rowChevron: { fontSize: 18, color: colors.textMute, marginLeft: 6 },

  tag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radii.chip, alignSelf: 'flex-start' },
  tagText: { fontSize: 12, fontWeight: '600' },
  tagPrimary: { backgroundColor: colors.primarySoft },
  tagPrimaryText: { color: colors.primary },
  tagSuccess: { backgroundColor: colors.successSoft },
  tagSuccessText: { color: colors.success },
  tagWarn: { backgroundColor: colors.warnSoft },
  tagWarnText: { color: colors.warn },
  tagMute: { backgroundColor: '#EEF0F4' },
  tagMuteText: { color: colors.textSub },

  empty: { alignItems: 'center', paddingVertical: 48 },
  emptyText: { fontSize: 15, color: colors.textSub },
  emptyHint: { fontSize: 13, color: colors.textMute, marginTop: 6, textAlign: 'center', paddingHorizontal: 24 },
});