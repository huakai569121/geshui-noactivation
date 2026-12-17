import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Notice, PageHeader, Row } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function SecurityScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="安全中心" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.section}>设备与授权</Text>
          <Row label="设备码" value="and-645374cf43d79ee0" />
          <Row label="本机授权到期时间" value="—" />
          <Row label="当前到期" value="永久有效" />
          <Row label="换机申请" value="联系管理员" onPress={() => router.push('/support' as never)} />
        </Card>

        <Notice kind="info">
          <Text style={s.notice}>
            需要设备码或换机，请到「安全中心」联系管理员。本机授权不提供自助解绑；确需换机，请联系管理员审核换机，每份授权仅支持一次换机。
          </Text>
        </Notice>

        <Card>
          <Text style={s.section}>时间校准</Text>
          <Row label="系统日期" value="与服务端日期比对" />
          <Row label="审计状态" value="正常" />
          <Text style={s.hint}>
            软件会静默读取国内网络时间，只核对年月日；相差 1 天按正常处理，连续 3 次日期异常才会阻断。
          </Text>
        </Card>

        <Card>
          <Text style={s.section}>数据</Text>
          <Row label="敏感数据加密" value="AES-GCM / AndroidKeyStore" />
          <Row label="本地存储目录" value="可用" />
        </Card>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  section: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 6 },
  notice: { fontSize: 12.5, color: colors.primary, lineHeight: 19 },
  hint: { fontSize: 12.5, color: colors.textSub, lineHeight: 19, marginTop: 6 },
});