import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PageHeader } from '../../components/ui';
import { colors, spacing } from '../../theme';

type Item = { label: string; icon: keyof typeof MaterialCommunityIcons.glyphMap; route: string; group: string };

const GROUPS: Item[] = [
  { group: '申报缴税', label: '综合所得年度汇算', icon: 'calendar-check-outline', route: '/todo' },
  { group: '申报缴税', label: '经营所得申报', icon: 'briefcase-outline', route: '/todo' },
  { group: '申报缴税', label: '税款计算', icon: 'calculator-variant-outline', route: '/calculation' },
  { group: '申报缴税', label: '增值税及附加税费', icon: 'percent-outline', route: '/detail' },

  { group: '查询', label: '收入纳税明细', icon: 'file-document-outline', route: '/detail' },
  { group: '查询', label: '纳税记录开具', icon: 'certificate-outline', route: '/results' },
  { group: '查询', label: '纳税明细信息', icon: 'format-list-text', route: '/results' },
  { group: '查询', label: '电子税务文书', icon: 'file-eye-outline', route: '/results' },
  { group: '查询', label: '税款计算结果', icon: 'sigma', route: '/calculation' },

  { group: '证明与备案', label: '专项附加扣除', icon: 'hand-heart-outline', route: '/personal/taxbenefit' },
  { group: '证明与备案', label: '个人养老金扣除', icon: 'piggy-bank-outline', route: '/personal/taxbenefit' },
  { group: '证明与备案', label: '税收优惠减免备案', icon: 'shield-check-outline', route: '/personal/taxbenefit-add' },
  { group: '证明与备案', label: '准予扣除的捐赠', icon: 'gift-outline', route: '/personal/taxbenefit-add' },

  { group: '身份与账户', label: '银行卡', icon: 'credit-card-outline', route: '/bankcard' },
  { group: '身份与账户', label: '家庭成员', icon: 'account-group-outline', route: '/family' },
  { group: '身份与账户', label: '任职受雇信息', icon: 'domain', route: '/employment' },
  { group: '身份与账户', label: '其他身份证件', icon: 'card-account-details-outline', route: '/personal/otherid' },
  { group: '身份与账户', label: '个人信息', icon: 'account-outline', route: '/personal' },

  { group: '更多', label: '帮助中心', icon: 'help-circle-outline', route: '/help' },
  { group: '更多', label: '安全中心', icon: 'shield-lock-outline', route: '/security' },
  { group: '更多', label: '客服与反馈', icon: 'chat-outline', route: '/support' },
  { group: '更多', label: '关于我们', icon: 'information-outline', route: '/about' },
];

export default function ServicesScreen() {
  const router = useRouter();
  const groups = [...new Set(GROUPS.map((g) => g.group))];
  return (
    <View style={s.screen}>
      <PageHeader title="服务" />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        {groups.map((g) => (
          <View key={g} style={s.group}>
            <Text style={s.groupTitle}>{g}</Text>
            <View style={s.grid}>
              {GROUPS.filter((i) => i.group === g).map((i) => (
                <Pressable key={i.label + i.group} onPress={() => router.push(i.route as never)} style={s.cell}>
                  <MaterialCommunityIcons name={i.icon} size={24} color={colors.primary} />
                  <Text style={s.cellLabel} numberOfLines={2}>{i.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  group: { marginBottom: 18 },
  groupTitle: { fontSize: 13, color: colors.textSub, marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: colors.card, borderRadius: 14, padding: 8 },
  cell: { width: '25%', alignItems: 'center', paddingVertical: 12 },
  cellLabel: { fontSize: 12, color: colors.text, marginTop: 8, textAlign: 'center' },
});