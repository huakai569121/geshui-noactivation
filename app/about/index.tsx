import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PageHeader, Row } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function AboutScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="关于我们" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={s.intro}>
            本软件为非官方学习辅助工具，由个人独立开发，与国家税务总局及各级税务机关无任何关联，不能替代电子税务局等官方办税渠道。
          </Text>
        </Card>

        <Card>
          <Row label="授权管理" onPress={() => router.push('/about/license-view' as never)} />
          <Row label="申请授权" onPress={() => router.push('/about/license-apply' as never)} />
          <Row label="激活授权" onPress={() => router.push('/about/license-activate' as never)} />
          <Row label="购买授权" onPress={() => router.push('/about/license-buy' as never)} />
        </Card>

        <Card>
          <Row label="热点资讯" onPress={() => router.push('/about/hotspots' as never)} />
          <Row label="调整文字位置" onPress={() => router.push('/about/text-position' as never)} />
          <Row label="免责声明" onPress={() => router.push('/support' as never)} />
        </Card>

        <Card>
          <Row label="版本" value="2.1.8 (43)" />
          <Row label="检查更新" value="已是最新版本" />
        </Card>

        <Text style={s.foot}>中华人民共和国家税务总局 · 税务局查询</Text>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  intro: { fontSize: 13.5, color: colors.textSub, lineHeight: 22 },
  foot: { textAlign: 'center', fontSize: 12, color: colors.textMute, marginTop: 16 },
});