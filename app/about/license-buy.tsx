import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Notice, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, radii, spacing } from '../../theme';

const PLANS = [
  { price: '90 元', term: '15 天', name: '半月授权' },
  { price: '120 元', term: '1 个月', name: '月度授权 · 含客服' },
  { price: '200 元', term: '永久有效', name: '终身授权 · 含客服' },
];

export default function LicenseBuyScreen() {
  const router = useRouter();
  const [picked, setPicked] = useState(1);
  return (
    <View style={s.screen}>
      <PageHeader title="购买授权" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <View style={s.tabs}>
          <Pressable style={[s.tab, s.tabActive]} onPress={() => router.push('/about/license-buy' as never)}>
            <Text style={[s.tabText, s.tabTextActive]}>购买授权</Text>
          </Pressable>
          <Pressable style={s.tab} onPress={() => router.push('/about/license-activate' as never)}>
            <Text style={s.tabText}>激活授权</Text>
          </Pressable>
        </View>

        <Notice kind="warn">
          <Text style={s.notice}>
            V2.1.8 已发布 —— 长按「收入纳税明细」，新增空白纳税卡片。支持推广码。
          </Text>
        </Notice>

        <Card style={s.featured}>
          <Text style={s.featuredLabel}>软件授权</Text>
          <Text style={s.featuredTerm}>1 个月</Text>
          <Text style={s.featuredSub}>在线申请 · 在线激活码</Text>
          <Text style={s.featuredPrice}>¥120</Text>
          <Text style={s.featuredPriceLabel}>当前应付</Text>
        </Card>

        <Card>
          <Text style={s.sectionTitle}>选择授权时长</Text>
          {PLANS.map((p, i) => (
            <Pressable
              key={p.price}
              onPress={() => setPicked(i)}
              style={[s.plan, picked === i && s.planActive]}
            >
              <Text style={[s.planPrice, picked === i && s.planPriceActive]}>{p.price}</Text>
              <Text style={s.planTerm}>{p.term}</Text>
              <Text style={s.planName}>{p.name}</Text>
            </Pressable>
          ))}
        </Card>

        <Notice kind="warn">
          <Text style={s.notice}>
            个人授权仅限本人使用，资料修改次数按档位限制；永久授权资料修改不限次数，商用建议选永久。
          </Text>
        </Notice>

        <Card>
          <Text style={s.sectionTitle}>本机设备码</Text>
          <Text style={s.device}>and-645374cf43d79ee0</Text>
        </Card>

        <PrimaryButton label="提交申请" onPress={() => router.push('/about/license-apply' as never)} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  tabs: { flexDirection: 'row', marginBottom: spacing.gap },
  tab: {
    flex: 1, paddingVertical: 13, alignItems: 'center',
    borderRadius: radii.button, borderWidth: 1, borderColor: colors.primary, backgroundColor: colors.card,
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: { color: colors.primary, fontSize: 15, fontWeight: '600' },
  tabTextActive: { color: '#fff' },
  notice: { fontSize: 12.5, color: colors.warn, lineHeight: 19 },
  featured: { backgroundColor: colors.primary },
  featuredLabel: { color: '#DCE8FC', fontSize: 12.5 },
  featuredTerm: { color: '#fff', fontSize: 26, fontWeight: '700', marginTop: 2 },
  featuredSub: { color: '#DCE8FC', fontSize: 12.5, marginTop: 2 },
  featuredPrice: { color: '#fff', fontSize: 26, fontWeight: '700', position: 'absolute', right: 14, top: 30 },
  featuredPriceLabel: { color: '#DCE8FC', fontSize: 12, position: 'absolute', right: 14, top: 62 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 10 },
  plan: { borderWidth: 1, borderColor: colors.line, borderRadius: 12, padding: 12, marginBottom: 8 },
  planActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  planPrice: { fontSize: 19, fontWeight: '700', color: colors.text },
  planPriceActive: { color: colors.primary },
  planTerm: { fontSize: 14, color: colors.text, marginTop: 2 },
  planName: { fontSize: 12, color: colors.textMute, marginTop: 2 },
  device: { fontSize: 15, color: colors.primary, fontWeight: '600' },
});