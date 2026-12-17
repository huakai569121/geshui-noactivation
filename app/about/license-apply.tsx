import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, Notice, PageHeader, PrimaryButton, Row } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function LicenseApplyScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [device, setDevice] = useState('and-645374cf43d79ee0');
  return (
    <View style={s.screen}>
      <PageHeader title="申请授权" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Notice kind="info">
          <Text style={s.notice}>
            提交后管理员会核对凭证并发放激活码；发码后到「激活授权」页即可一键激活。邮箱仅用于必要时联系，不是收码渠道。
          </Text>
        </Notice>

        <Card>
          <Text style={s.label}>邮箱或手机号</Text>
          <TextInput
            style={s.input}
            value={email}
            onChangeText={setEmail}
            placeholder="便于接收激活码，建议填写"
            placeholderTextColor={colors.textMute}
            autoCapitalize="none"
          />
        </Card>

        <Card>
          <Text style={s.label}>本机设备码</Text>
          <TextInput style={s.input} value={device} onChangeText={setDevice} placeholderTextColor={colors.textMute} />
          <Text style={s.hint}>设备码还在生成时请稍后重试；申请、换机和客服核对都以完整设备码为准。</Text>
        </Card>

        <Card>
          <Row label="授权时长" value="1 个月 / 永久" />
          <Row label="激活方式" value="在线激活（管理员核对凭证后发放激活码）" />
          <Row label="付款方式" value="京东卡卡密 / 自定义金额" />
        </Card>

        <PrimaryButton label="提交申请" onPress={() => router.push('/about/license-activate' as never)} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  notice: { fontSize: 12.5, color: colors.primary, lineHeight: 19 },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: colors.line, borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 11, fontSize: 14.5, color: colors.text, backgroundColor: '#FBFCFD',
  },
  hint: { fontSize: 12.5, color: colors.textSub, marginTop: 6, lineHeight: 19 },
});