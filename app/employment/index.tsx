import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

const JOBS = [
  { company: '某某某有限公司', from: '2023-04', to: '至今' },
  { company: '某某科技有限公司', from: '2021-06', to: '2023-03' },
];

export default function EmploymentScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="任职受雇信息" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        {JOBS.map((j) => (
          <Card key={j.company} onPress={() => router.push('/employment/edit' as never)}>
            <Text style={s.company}>{j.company}</Text>
            <Text style={s.period}>任职受雇日期：{j.from} 至 {j.to}</Text>
          </Card>
        ))}
        {JOBS.length === 0 && <EmptyState label="至少保留一条任职受雇信息" />}
        <PrimaryButton label="添加任职受雇信息" onPress={() => router.push('/employment/edit' as never)} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  company: { fontSize: 15, fontWeight: '600', color: colors.text },
  period: { fontSize: 13, color: colors.textSub, marginTop: 5 },
});