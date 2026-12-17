import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PageHeader, PrimaryButton } from '../components/ui';
import { colors, spacing } from '../theme';

export default function SupportScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="客服与反馈" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.page} showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.para}>
            激活失败、设备码、安装更新、授权到期等问题都可以直接在这里留言；管理员回复会显示在下方，也可点「刷新」立即获取。
          </Text>
        </Card>

        <Card>
          <Text style={s.section}>常见问题</Text>
          <Text style={s.link} onPress={() => router.push('/help' as never)}>帮助中心 ›</Text>
          <Text style={s.link} onPress={() => router.push('/about/license-activate' as never)}>激活授权 ›</Text>
          <Text style={s.link} onPress={() => router.push('/about/license-apply' as never)}>申请授权 ›</Text>
        </Card>

        <Card>
          <Text style={s.section}>免责声明</Text>
          <Text style={s.para}>
            查看税款计算结果不构成纳税申报、汇算清缴或财务记账的依据，最终以税务机关认定为准。{'\n'}
            严禁转售、二次分发、公开传播，严禁用于虚假申报、虚增扣除、骗取退税等任何违法违规用途。
          </Text>
        </Card>

        <PrimaryButton label="提交反馈" onPress={() => router.push('/feedback' as never)} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  page: { padding: spacing.page },
  para: { fontSize: 13.5, color: colors.textSub, lineHeight: 21 },
  section: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 8 },
  link: { fontSize: 14.5, color: colors.primary, paddingVertical: 10 },
});