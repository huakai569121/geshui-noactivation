import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PageHeader, Row, Tag } from '../../components/ui';
import { colors, spacing } from '../../theme';

const MENU = [
  { label: '个人信息', icon: 'account-outline' as const, route: '/personal' },
  { label: '银行卡管理', icon: 'credit-card-outline' as const, route: '/bankcard' },
  { label: '家庭成员', icon: 'account-group-outline' as const, route: '/family' },
  { label: '任职受雇信息', icon: 'domain' as const, route: '/employment' },
  { label: '安全中心', icon: 'shield-lock-outline' as const, route: '/security' },
  { label: '客服与反馈', icon: 'chat-outline' as const, route: '/support' },
  { label: '关于我们', icon: 'information-outline' as const, route: '/about' },
];

export default function ProfileScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="我的" />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card style={s.user}>
          <View style={s.avatar}>
            <MaterialCommunityIcons name="account" size={30} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.userName}>未登录</Text>
            <Text style={s.userSub}>登录后可查看纳税记录与申报明细</Text>
          </View>
          <Text style={s.chevron}>›</Text>
        </Card>

        <Card style={s.license}>
          <View style={s.licenseTop}>
            <Text style={s.licenseTitle}>授权状态</Text>
            <Tag label="已激活" tone="success" />
          </View>
          <Text style={s.licenseText}>激活码与本机设备绑定，更换设备请联系管理员。</Text>
          <View style={s.licenseActions}>
            <Text style={s.licenseLink} onPress={() => router.push('/about/license-activate')}>激活授权 ›</Text>
            <Text style={s.licenseLink} onPress={() => router.push('/about/license-apply')}>申请授权 ›</Text>
          </View>
        </Card>

        <Card>
          {MENU.map((m) => (
            <Row key={m.label} label={m.label} onPress={() => router.push(m.route as never)} />
          ))}
        </Card>

        <Card>
          <Row label="版本" value="2.1.8 (43)" />
          <Row label="设备码" value="本机" onPress={() => router.push('/security')} />
        </Card>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  user: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  userName: { fontSize: 16, fontWeight: '600', color: colors.text },
  userSub: { fontSize: 12.5, color: colors.textSub, marginTop: 3 },
  chevron: { fontSize: 20, color: colors.textMute },

  license: { backgroundColor: colors.successSoft },
  licenseTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  licenseTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  licenseText: { fontSize: 12.5, color: colors.textSub, marginTop: 6, lineHeight: 19 },
  licenseActions: { flexDirection: 'row', marginTop: 10 },
  licenseLink: { color: colors.primary, fontSize: 13.5, marginRight: 18 },
});