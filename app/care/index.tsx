import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function CareScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="关怀版" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.page} showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.title}>关怀版说明</Text>
          <Text style={s.para}>
            切换关怀版只放大常用入口，业务数据仍在标准版中查看。如需返回标准版，可在「我的 · 设置」中切换。
          </Text>
        </Card>
        <Card>
          <Text style={s.title}>常用入口</Text>
          <Entry label="收入纳税明细" route="/detail" />
          <Entry label="税款计算" route="/calculation" />
          <Entry label="纳税记录开具" route="/results" />
          <Entry label="年度汇算" route="/todo" />
        </Card>
        <PrimaryButton label="返回标准版" onPress={() => router.back()} />
      </ScrollView>
    </View>
  );
}

function Entry({ label, route }: { label: string; route: string }) {
  const router = useRouter();
  return (
    <Text style={s.entry} onPress={() => router.push(route as never)}>
      {label} ›
    </Text>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  page: { padding: spacing.page },
  para: { fontSize: 13.5, color: colors.textSub, lineHeight: 21 },
  title: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 8 },
  entry: { fontSize: 16, color: colors.primary, paddingVertical: 12 },
});