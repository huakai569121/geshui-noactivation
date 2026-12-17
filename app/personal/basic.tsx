import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, PageHeader, Row } from '../../components/ui';
import { spacing } from '../../theme';

export default function PersonalBasicScreen() {
  const router = useRouter();
  return (
    <ScrollView style={s.screen} contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
      <PageHeader title="基本信息" onBack={() => router.back()} />
      <Card>
        <Row label="姓名" value="—" />
        <Row label="证件号码" value="—" />
        <Row label="纳税人识别号" value="—" />
        <Row label="扣缴义务人" value="—" />
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F6F8' },
  body: { padding: spacing.page },
});