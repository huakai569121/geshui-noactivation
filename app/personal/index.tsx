import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Notice, PageHeader, Row } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function PersonalScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="个人信息" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          <Row label="姓名" value="—" />
          <Row label="证件号码" value="—" />
          <Row label="证件类型" value="居民身份证" />
          <Row label="性别" value="—" />
          <Row label="民族" value="汉族" />
          <Row label="国籍" value="中国" />
          <Row label="出生年月日" value="—" />
          <Row label="电子邮箱" value="—" />
          <Row label="居住地址" value="—" />
        </Card>

        <Notice kind="info">
          <Text style={s.notice}>
            出生日期、性别、国籍、户籍、居住地址、学历、民族、邮箱等统一在服务端维护；为避免本机留存敏感住址，「个人信息 · 基本信息」页已下线，不再提供在线查看与编辑。
          </Text>
        </Notice>

        <Card>
          <Text style={s.section}>关联信息</Text>
          <Row label="专项附加扣除" onPress={() => router.push('/personal/taxbenefit' as never)} />
          <Row label="个人养老金扣除" onPress={() => router.push('/personal/taxbenefit' as never)} />
          <Row label="其他身份证件" onPress={() => router.push('/personal/otherid' as never)} />
          <Row label="银行卡" onPress={() => router.push('/bankcard' as never)} />
          <Row label="家庭成员" onPress={() => router.push('/family' as never)} />
        </Card>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  notice: { fontSize: 12.5, color: colors.primary, lineHeight: 19 },
  section: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 6 },
});