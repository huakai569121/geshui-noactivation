import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, Notice, PageHeader, PrimaryButton, Row } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function TaxBenefitAddScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="新增专项附加扣除" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.section}>扣除项目</Text>
          <Row label="子女教育" value="请选择" />
          <Row label="扣除年度" value="2026" />
          <Row label="分摊方式" value="由一方全额扣除" />
        </Card>

        <Card>
          <Text style={s.section}>信息填写</Text>
          <Field label="子女姓名" placeholder="请输入姓名" />
          <Field label="证件号码" placeholder="请输入证件号码" />
          <Field label="受教育类型" placeholder="请选择" />
          <Field label="教育阶段" placeholder="请选择" />
        </Card>

        <Notice kind="warn">
          <Text style={s.notice}>专项附加扣除和个人养老金已体现在税款计算过程中，在本期数据中不予显示，您可在「税款计算 · 累计收入与扣除详情」中查看。</Text>
        </Notice>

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
  section: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 6 },
  field: { paddingVertical: 10 },
  fieldLabel: { fontSize: 13.5, color: colors.textSub, marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: colors.line, borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 11, fontSize: 14.5, color: colors.text, backgroundColor: '#FBFCFD',
  },
  notice: { fontSize: 12.5, color: colors.warn, lineHeight: 19 },
});