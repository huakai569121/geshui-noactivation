import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, PageHeader, Tag } from '../components/ui';
import { colors, spacing } from '../theme';

const RECORDS = [
  { month: '2026-11', income: '12,500.00', tax: '318.00', type: '正常工资薪金' },
  { month: '2026-10', income: '12,500.00', tax: '318.00', type: '正常工资薪金' },
  { month: '2026-09', income: '13,200.00', tax: '452.00', type: '正常工资薪金' },
];

export default function DetailScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="收入纳税明细" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.hint}>
            此处数据为扣缴单位为您申报的数据，如有异议，请联系您的单位处理。
          </Text>
        </Card>
        {RECORDS.map((r) => (
          <Card key={r.month}>
            <View style={s.rowTop}>
              <Text style={s.month}>{r.month}</Text>
              <Tag label={r.type} tone="mute" />
            </View>
            <View style={s.amounts}>
              <View style={s.amount}>
                <Text style={s.amountLabel}>收入金额</Text>
                <Text style={s.amountValue}>{r.income}</Text>
              </View>
              <View style={s.amount}>
                <Text style={s.amountLabel}>已申报税额</Text>
                <Text style={s.amountValue}>{r.tax}</Text>
              </View>
            </View>
          </Card>
        ))}
        {RECORDS.length === 0 && <EmptyState label="暂无收入纳税记录" />}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  hint: { fontSize: 12.5, color: colors.textSub, lineHeight: 19 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  month: { fontSize: 15, fontWeight: '600', color: colors.text },
  amounts: { flexDirection: 'row' },
  amount: { flex: 1 },
  amountLabel: { fontSize: 12, color: colors.textMute },
  amountValue: { fontSize: 16, fontWeight: '600', color: colors.text, marginTop: 2 },
});