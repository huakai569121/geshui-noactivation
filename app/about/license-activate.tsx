import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, Notice, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function LicenseActivateScreen() {
  const router = useRouter();
  const [code, setCode] = useState('');
  return (
    <View style={s.screen}>
      <PageHeader title="激活授权" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Notice kind="info">
          <Text style={s.notice}>
            激活码只能绑定一台设备。请把完整设备码和情况发给管理员核对；不要反复尝试，也不要转发给他人。激活码首次使用后会与本机设备码绑定。
          </Text>
        </Notice>

        <Card>
          <Text style={s.label}>激活码</Text>
          <TextInput
            style={s.input}
            value={code}
            onChangeText={setCode}
            placeholder="请粘贴管理员发给你的激活码"
            placeholderTextColor={colors.textMute}
            multiline
          />
          <PrimaryButton label="立即激活" style={{ marginTop: 14 }} onPress={() => router.back()} />
        </Card>

        <Card>
          <Text style={s.label}>本机设备码</Text>
          <Text style={s.device}>and-645374cf43d79ee0</Text>
          <Text style={s.hint}>设备码与本机绑定，换机后需重新申请授权。</Text>
        </Card>

        <Card>
          <Text style={s.label}>授权状态</Text>
          <Text style={s.state}>已激活 · 无需重复激活</Text>
          <Text style={s.hint}>
            激活成功后断网可用至到期日；续期请使用管理员新发的激活码，旧码不能重复增加时长。
          </Text>
        </Card>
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
    borderWidth: 1, borderColor: colors.line, borderRadius: 10, minHeight: 88,
    paddingHorizontal: 12, paddingVertical: 11, fontSize: 14.5, color: colors.text,
    backgroundColor: '#FBFCFD', textAlignVertical: 'top',
  },
  device: { fontSize: 15, color: colors.primary, fontWeight: '600' },
  state: { fontSize: 15, color: colors.success, fontWeight: '600' },
  hint: { fontSize: 12.5, color: colors.textSub, marginTop: 6, lineHeight: 19 },
});