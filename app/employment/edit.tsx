import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function EmploymentEditScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="任职受雇信息" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Card>
          <Field label="单位名称" placeholder="请输入单位名称" />
          <Field label="纳税人识别号" placeholder="请输入统一社会信用代码" />
          <Field label="任职开始日期" placeholder="请选择" />
          <Field label="离职日期" placeholder="请选择（在职可留空）" />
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