import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Notice, PageHeader, PrimaryButton } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function TextPositionScreen() {
  const router = useRouter();
  return (
    <View style={s.screen}>
      <PageHeader title="调整文字位置" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Notice kind="info">
          <Text style={s.notice}>
            整页图按原始像素比例显示，首页可上下滑动查看；未上传时使用各自的内置底图。换图后请到「调整热区」重新对齐点击区域。
          </Text>
        </Notice>

        <Card>
          <Text style={s.section}>图片规格</Text>
          <Text style={s.body}>
            首页与「我的」页各有一套底图与热区，互不影响。前、登录后各有一套底图与热区，互不影响。{'\n'}
            图片与热区仅保存在本设备。
          </Text>
        </Card>

        <Card>
          <Text style={s.section}>热区调整</Text>
          <Text style={s.body}>
            热区可拖动、缩放，也能新增或删除。拖动文字调整位置，松开自动保存。{'\n'}
            比例不同会影响热区对齐，需要重新调整热区。
          </Text>
        </Card>

        <PrimaryButton label="恢复默认位置" onPress={() => router.back()} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  notice: { fontSize: 12.5, color: colors.primary, lineHeight: 19 },
  section: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 8 },
});