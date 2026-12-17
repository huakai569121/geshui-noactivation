import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

const MEMBERS = [
  { name: '配偶', label: '配偶', relation: '夫妻' },
  { name: '父亲', label: '父亲', relation: '赡养老人' },
  { name: '母亲', label: '母亲', relation: '赡养老人' },
];

export default function FamilyScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="家庭成员" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        {MEMBERS.map((m) => (
          <Card key={m.name}>
            <View style={s.row}>
              <MaterialCommunityIcons name="account" size={22} color={colors.primary} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={s.name}>{m.name}</Text>
                <Text style={s.rel}>{m.relation}</Text>
              </View>
              <Text style={s.chevron}>›</Text>
            </View>
          </Card>
        ))}
        {MEMBERS.length === 0 && <EmptyState label="暂无家庭成员" />}
        <PrimaryButton label="添加家庭成员" onPress={() => router.push('/family/add' as never)} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '600', color: colors.text },
  rel: { fontSize: 12.5, color: colors.textSub, marginTop: 2 },
  chevron: { fontSize: 19, color: colors.textMute },
});