import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Notice, PageHeader } from '../../components/ui';
import { colors, radii, spacing } from '../../theme';

const QUICK = [
  { label: '收入纳税明细', icon: 'file-document-outline' as const, route: '/detail' },
  { label: '税款计算', icon: 'calculator-variant-outline' as const, route: '/calculation' },
  { label: '纳税记录开具', icon: 'certificate-outline' as const, route: '/results' },
  { label: '年度汇算', icon: 'calendar-check-outline' as const, route: '/todo' },
];

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="个人所得税" right={<MaterialCommunityIcons name="bell-outline" size={22} color={colors.textSub} />} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card style={s.banner}>
          <Text style={s.bannerTitle}>年度汇算清缴</Text>
          <Text style={s.bannerSub}>办理综合所得年度汇算，多退少补</Text>
        </Card>

        <View style={s.grid}>
          {QUICK.map((q) => (
            <Card key={q.label} style={s.gridItem} onPress={() => router.push(q.route as never)}>
              <MaterialCommunityIcons name={q.icon} size={26} color={colors.primary} />
              <Text style={s.gridLabel}>{q.label}</Text>
            </Card>
          ))}
        </View>

        <Card>
          <Text style={s.sectionTitle}>本期数据</Text>
          <RowLine label="本期收入" value="—" />
          <RowLine label="本期专项附加扣除合计" value="—" />
          <RowLine label="本期减除费用" value="5000.00 元" />
          <RowLine label="应纳税额" value="—" />
        </Card>

        <Notice kind="warn">
          <Text style={s.noticeText}>
            税款计算结果不构成纳税申报、汇算清缴或财务记账的依据，最终以税务机关认定为准。
          </Text>
        </Notice>

        <Card onPress={() => router.push('/about/hotspots')}>
          <Text style={s.sectionTitle}>热点资讯</Text>
          <Text style={s.linkText}>个人所得税专项附加扣除政策解读 ›</Text>
          <Text style={s.linkText}>关于优化个人所得税预约办税服务通知公告 ›</Text>
        </Card>
      </ScrollView>
    </View>
  );
}

function RowLine({ label, value }: { label: string; value: string }) {
  return (
    <View style={s.line}>
      <Text style={s.lineLabel}>{label}</Text>
      <Text style={s.lineValue}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  banner: { backgroundColor: colors.primary, marginBottom: spacing.gap },
  bannerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  bannerSub: { color: '#DCE8FC', fontSize: 13, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -spacing.gap / 2 },
  gridItem: { width: '50%', marginHorizontal: spacing.gap / 2, alignItems: 'center', paddingVertical: 16 },
  gridLabel: { fontSize: 13, color: colors.text, marginTop: 8 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 8 },
  line: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9 },
  lineLabel: { fontSize: 14, color: colors.textSub },
  lineValue: { fontSize: 14, color: colors.text },
  noticeText: { fontSize: 12.5, color: colors.warn, lineHeight: 19 },
  linkText: { fontSize: 14, color: colors.primary, paddingVertical: 7 },
});