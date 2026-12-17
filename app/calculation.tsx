import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Notice, PageHeader } from '../components/ui';
import { colors, spacing } from '../theme';

export default function CalculationScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="税款计算" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Notice kind="info">
          <Text style={s.notice}>
            税款计算采用累计计税方式，累计收入与扣除详情数据已包括本期数据。
          </Text>
        </Notice>

        <Card>
          <Text style={s.section}>收入与扣除</Text>
          <Line label="本期收入" value="—" />
          <Line label="本期免税收入" value="—" />
          <Line label="本期减除费用" value="5,000.00 元" />
          <Line label="本期专项附加扣除合计" value="—" />
          <Line label="本期专项扣除" value="—" />
          <Line label="本期其他扣除" value="—" />
          <Line label="本期准予扣除的捐赠" value="—" />
        </Card>

        <Card>
          <Text style={s.section}>计算结果</Text>
          <Line label="应纳税所得额" value="—" bold />
          <Line label="税率 / 预扣率" value="—" />
          <Line label="速算扣除数" value="—" />
          <Line label="应纳税额" value="—" bold />
          <Line label="减免税额" value="—" />
          <Line label="已缴税额" value="—" />
        </Card>

        <Card>
          <Text style={s.section}>预扣率表一（工资薪金、连续劳务）</Text>
          <Text style={s.table}>
            累计预扣预缴应纳税所得额不超过 36,000 元的部分，税率 3%，速算扣除数 0；{'\n'}
            超过 36,000 元至 144,000 元的部分，税率 10%，速算扣除数 2,520；{'\n'}
            超过 144,000 元至 300,000 元的部分，税率 20%，速算扣除数 16,920。
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
}

function Line({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={s.line}>
      <Text style={s.lineLabel}>{label}</Text>
      <Text style={[s.lineValue, bold && s.lineValueBold]}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  notice: { fontSize: 12.5, color: colors.primary, lineHeight: 19 },
  section: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 8 },
  line: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9 },
  lineLabel: { fontSize: 14, color: colors.textSub },
  lineValue: { fontSize: 14, color: colors.text },
  lineValueBold: { fontWeight: '700' },
  table: { fontSize: 13, color: colors.textSub, lineHeight: 22 },
});