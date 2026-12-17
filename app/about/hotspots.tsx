import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PageHeader } from '../../components/ui';
import { colors, spacing } from '../../theme';

const ARTICLES = [
  { title: '个人所得税专项附加扣除政策解读', tag: '政策解读' },
  { title: '关于优化个人所得税预约办税服务通知公告', tag: '公告' },
  { title: '关于近期虚假退税宣传的温馨提示', tag: '提示' },
  { title: '如何办理综合所得年度汇算？', tag: '问答' },
];

export default function HotspotsScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="热点资讯" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.lead}>快速了解最新税收政策与解读</Text>
        </Card>
        {ARTICLES.map((a) => (
          <Card key={a.title}>
            <Text style={s.title}>{a.title}</Text>
            <Text style={s.tag}>{a.tag}</Text>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  lead: { fontSize: 13.5, color: colors.textSub },
  title: { fontSize: 15, fontWeight: '600', color: colors.text, lineHeight: 22 },
  tag: { fontSize: 12, color: colors.primary, marginTop: 6 },
});