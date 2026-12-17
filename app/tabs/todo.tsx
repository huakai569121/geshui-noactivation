import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, PageHeader, Tag } from '../../components/ui';
import { colors, spacing } from '../../theme';

const TODOS = [
  { title: '综合所得年度汇算', desc: '办理年度汇算，确认应退或应补税额', tone: 'primary' as const, tag: '进行中', route: '/todo' },
  { title: '专项附加扣除确认', desc: '确认下一年度子女教育、住房贷款等扣除信息', tone: 'warn' as const, tag: '待确认', route: '/personal/taxbenefit' },
  { title: '银行卡认证', desc: '添加银行卡用于退税到账', tone: 'success' as const, tag: '已完成', route: '/bankcard' },
];

export default function TodoScreen() {
  const router = useRouter();
  if (!TODOS.length) return <EmptyState label="暂无未办结事项" />;
  return (
    <View style={s.screen}>
      <PageHeader title="待办" />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card style={s.hint}>
          <Text style={s.hintText}>
            目前待办功能仅提供部分待办事项的服务，我们将持续升级，为您提供更全面的待办提醒。
          </Text>
        </Card>
        {TODOS.map((t) => (
          <Card key={t.title} onPress={() => router.push(t.route as never)}>
            <View style={s.rowTop}>
              <Text style={s.title}>{t.title}</Text>
              <Tag label={t.tag} tone={t.tone} />
            </View>
            <Text style={s.desc}>{t.desc}</Text>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  hint: { backgroundColor: colors.primarySoft },
  hintText: { fontSize: 12.5, color: colors.primary, lineHeight: 19 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 15, fontWeight: '600', color: colors.text, flex: 1, marginRight: 8 },
  desc: { fontSize: 13, color: colors.textSub, marginTop: 6, lineHeight: 19 },
});