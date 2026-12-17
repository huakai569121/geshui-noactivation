import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, Notice, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

const CARDS = [
  { bank: '中国工商银行', no: '6222 **** **** 1234', primary: true },
  { bank: '中国建设银行', no: '6217 **** **** 5678', primary: false },
  { bank: '招商银行', no: '6214 **** **** 9012', primary: false },
];

export default function BankCardScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="银行卡" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Notice kind="info">
          <Text style={s.notice}>
            您可以选择注册时所使用的证件或已添加的其他身份证件来绑定银行卡。您的单张银行卡认证次数上限为 3 次，超次数后还未添加成功的，请改日再试。
          </Text>
        </Notice>

        {CARDS.map((c) => (
          <Card key={c.no}>
            <View style={s.rowTop}>
              <MaterialCommunityIcons name="credit-card-outline" size={24} color={colors.primary} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={s.bank}>{c.bank}</Text>
                <Text style={s.no}>{c.no}</Text>
              </View>
              {c.primary ? <Text style={s.primaryTag}>默认</Text> : null}
            </View>
          </Card>
        ))}

        {CARDS.length === 0 && <EmptyState label="暂无已绑定银行卡" />}

        <PrimaryButton label="添加银行卡" onPress={() => router.push('/bankcard/add' as never)} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  notice: { fontSize: 12.5, color: colors.primary, lineHeight: 19 },
  rowTop: { flexDirection: 'row', alignItems: 'center' },
  bank: { fontSize: 15, fontWeight: '600', color: colors.text },
  no: { fontSize: 13, color: colors.textSub, marginTop: 2 },
  primaryTag: { fontSize: 12, color: colors.primary, fontWeight: '600' },
});