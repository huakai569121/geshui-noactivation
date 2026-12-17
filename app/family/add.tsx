import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, PageHeader, PrimaryButton, Row } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function FamilyAddScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="添加家庭成员" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Card>
          <Field label="姓名" placeholder="请输入姓名" />
          <Field label="证件号码" placeholder="请输入证件号码" />
          <Row label="与本人关系" value="请选择" />
          <Row label="身份证件类型" value="居民身份证" />
        </Card>
        <PrimaryButton label="保存" onPress={() => router.back()} />
      </ScrollView>
    </View>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <View style={s.field}>
      <Text style={s.fieldLabel}>{label}</Text>
      <TextInput style={s.input} placeholder={placeholder} placeholderTextColor={colors.textMute} />
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  field: { paddingVertical: 10 },
  fieldLabel: { fontSize: 13.5, color: colors.textSub, marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: colors.line, borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 11, fontSize: 14.5, color: colors.text, backgroundColor: '#FBFCFD',
  },
});