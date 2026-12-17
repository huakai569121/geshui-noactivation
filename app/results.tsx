import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, PageHeader, Row } from '../components/ui';
import { colors, spacing } from '../theme';

const ITEMS = [
  { label: '纳税记录开具', desc: '生成或查看纳税记录' },
  { label: '纳税明细信息', desc: '查看个人所得税纳税明细' },
  { label: '电子税务文书', desc: '查看电子税务文书信息' },
  { label: '税款计算结果', desc: '查看税款计算结果' },
  { label: '数电票证查验', desc: '查询和管理数电票证信息' },
  { label: '税收票证真伪', desc: '查询纳税记录等税收票证信息真伪' },
  { label: '涉税专业服务机构', desc: '查询全国涉税专业服务机构信息' },
];

export default function ResultsScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="查询与开具" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          {ITEMS.map((i, idx) => (
            <Row key={i.label} label={i.label} value={idx === ITEMS.length - 1 ? undefined : i.desc} />
          ))}
        </Card>
        <EmptyState label="暂无已办结事项" hint="办理完成后可在此查看记录" />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
});