import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [pwd, setPwd] = useState('');
  return (
    <View style={s.screen}>
      <PageHeader title="登录" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.label}>手机号</Text>
          <TextInput style={s.input} value={phone} onChangeText={setPhone} placeholder="请输入您的手机号码" placeholderTextColor={colors.textMute} keyboardType="phone-pad" />
          <Text style={s.label} >密码</Text>
          <TextInput style={s.input} value={pwd} onChangeText={setPwd} placeholder="请输入密码" placeholderTextColor={colors.textMute} secureTextEntry />
        </Card>

        <PrimaryButton label="登录" onPress={() => router.back()} />

        <View style={s.links}>
          <Text style={s.link} onPress={() => router.back()}>注册</Text>
          <Text style={s.link} onPress={() => router.back()}>找回密码</Text>
          <Text style={s.link} onPress={() => router.back()}>其他登录方式</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  page: { padding: spacing.page },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8, marginTop: 6 },
  input: {
    borderWidth: 1, borderColor: colors.line, borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 12, fontSize: 14.5, color: colors.text, backgroundColor: '#FBFCFD',
  },
  links: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  link: { color: colors.primary, fontSize: 13.5, marginHorizontal: 12 },
});