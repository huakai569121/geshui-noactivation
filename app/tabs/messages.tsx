import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, PageHeader, Tag } from '../../components/ui';
import { colors, spacing } from '../../theme';

const MESSAGES = [
  { title: '系统公告', body: '关于优化个人所得税预约办税服务通知公告', time: '2026-12-01', tone: 'primary' as const },
  { title: '政策解读', body: '个人所得税专项附加扣除政策解读', time: '2026-11-20', tone: 'primary' as const },
  { title: '温馨提示', body: '关于近期虚假退税宣传的温馨提示', time: '2026-10-08', tone: 'warn' as const },
];

export default function MessagesScreen() {
  const router = useRouter();
  if (!MESSAGES.length) return <EmptyState label="暂无消息" hint="提交反馈后回复会显示在这里" />;
  return (
    <View style={s.screen}>
      <PageHeader title="消息" right={<Text style={s.refresh} onPress={() => router.push('/support')}>刷新</Text>} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        {MESSAGES.map((m) => (
          <Card key={m.title + m.time}>
            <View style={s.rowTop}>
              <Text style={s.title}>{m.title}</Text>
              <Tag label={m.tone === 'warn' ? '提示' : '公告'} tone={m.tone} />
            </View>
            <Text style={s.bodyText}>{m.body}</Text>
            <Text style={s.time}>{m.time}</Text>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  refresh: { color: colors.primary, fontSize: 14 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 15, fontWeight: '600', color: colors.text, flex: 1, marginRight: 8 },
  bodyText: { fontSize: 13.5, color: colors.textSub, marginTop: 6, lineHeight: 20 },
  time: { fontSize: 12, color: colors.textMute, marginTop: 8 },
});