import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, PageHeader, PrimaryButton } from '../components/ui';
import { colors, spacing } from '../theme';

export default function FeedbackScreen() {
  const router = useRouter();
  const [text, setText] = useState('');
  return (
    <View style={s.screen}>
      <PageHeader title="意见反馈" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.label}>问题描述</Text>
          <TextInput
            style={s.input}
            value={text}
            onChangeText={setText}
            placeholder="请描述遇到的问题或想增加的功能，越具体越好"
            placeholderTextColor={colors.textMute}
            multiline
          />
          <Text style={s.hint}>请至少输入 5 个字，方便我们定位问题。</Text>
        </Card>

        <Card>
          <Text style={s.label}>联系方式（选填）</Text>
          <TextInput
            style={s.input}
            placeholder="邮箱或手机号，方便回复你"
            placeholderTextColor={colors.textMute}
            autoCapitalize="none"
          />
          <Text style={s.hint}>写反馈会实时推送到管理员，通常 1 天内处理。</Text>
        </Card>

        <PrimaryButton label="提交" onPress={() => router.back()} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  page: { padding: spacing.page },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: colors.line, borderRadius: 10, minHeight: 96,
    paddingHorizontal: 12, paddingVertical: 11, fontSize: 14.5, color: colors.text,
    backgroundColor: '#FBFCFD', textAlignVertical: 'top',
  },
  hint: { fontSize: 12.5, color: colors.textSub, marginTop: 6 },
});