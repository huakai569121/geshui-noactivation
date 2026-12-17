import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PageHeader, Row } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function AdminScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="管理面板" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.page} showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.section}>授权管理</Text>
          <Row label="激活码发放" value="管理员核对凭证后发放" />
          <Row label="换机审核" value="每份授权仅支持一次换机" />
          <Row label="资料修改额度" value="个人授权按档位限制" />
        </Card>

        <Card>
          <Text style={s.section}>系统</Text>
          <Row label="后端数据管理" value="—" />
          <Row label="时间源" value="国内网络时间" />
          <Row label="审计频率" value="严格（每次打开）" />
        </Card>

        <Card>
          <Text style={s.section}>入口</Text>
          <Text style={s.link} onPress={() => router.push('/about/license-apply' as never)}>申请授权 ›</Text>
          <Text style={s.link} onPress={() => router.push('/about/license-buy' as never)}>购买授权 ›</Text>
          <Text style={s.link} onPress={() => router.push('/about/hotspots' as never)}>热点资讯 ›</Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  page: { padding: spacing.page },
  section: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 6 },
  link: { fontSize: 14.5, color: colors.primary, paddingVertical: 10 },
});