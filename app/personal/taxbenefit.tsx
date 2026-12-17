import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

const KINDS = [
  { label: '子女教育', icon: 'school-outline' as const },
  { label: '继续教育', icon: 'book-open-outline' as const },
  { label: '大病医疗', icon: 'hospital-box-outline' as const },
  { label: '住房贷款利息', icon: 'home-outline' as const },
  { label: '住房租金', icon: 'key-outline' as const },
  { label: '赡养老人', icon: 'account-group-outline' as const },
  { label: '3 岁以下婴幼儿照护', icon: 'baby-carriage' as const },
];

export default function TaxBenefitScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="专项附加扣除" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          {KINDS.map((k) => (
            <Pressable key={k.label} style={s.item} onPress={() => router.push('/personal/taxbenefit-add' as never)}>
              <MaterialCommunityIcons name={k.icon} size={22} color={colors.primary} />
              <Text style={s.itemLabel}>{k.label}</Text>
              <Text style={s.chevron}>›</Text>
            </Pressable>
          ))}
        </Card>

        <PrimaryButton label="新增扣除信息" onPress={() => router.push('/personal/taxbenefit-add' as never)} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 },
  itemLabel: { flex: 1, fontSize: 15, color: colors.text, marginLeft: 12 },
  chevron: { fontSize: 19, color: colors.textMute },
});