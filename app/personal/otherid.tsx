import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

const IDS = [
  { label: '中国港澳居民来往内地通行证', value: '—' },
  { label: '中国台湾居民来往大陆通行证', value: '—' },
  { label: '外国护照', value: '—' },
];

export default function OtherIdScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="其他身份证件" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          {IDS.map((i) => (
            <Pressable key={i.label} style={s.item}>
              <MaterialCommunityIcons name="card-account-details-outline" size={22} color={colors.primary} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={s.itemLabel}>{i.label}</Text>
                <Text style={s.itemValue}>{i.value}</Text>
              </View>
            </Pressable>
          ))}
        </Card>
        <PrimaryButton label="添加其他身份证件" onPress={() => router.push('/personal/otherid-add' as never)} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  itemLabel: { fontSize: 14.5, color: colors.text },
  itemValue: { fontSize: 12.5, color: colors.textMute, marginTop: 2 },
});