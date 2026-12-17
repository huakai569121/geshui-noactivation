import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, PageHeader, PrimaryButton, Row } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function BankCardAddScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="添加银行卡" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Card>
          <Field label="银行卡号" placeholder="请输入银行卡号（16-19 位）" />
          <Row label="所属银行" value="请选择所属银行" />
          <Row label="证件类型" value="居民身份证" />
          <Row label="预留手机号" value="—" />
        </Card>
        <PrimaryButton label="下一步" onPress={() => router.back()} />
      </ScrollView>
    </View>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <View style={s.field}>
      <Text style={s.fieldLabel}>{label}</Text>
      <TextInput style={s.input} placeholder={placeholder} placeholderTextColor={colors.textMute} keyboardType="number-pad" />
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