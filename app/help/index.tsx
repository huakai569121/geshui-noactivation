import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PageHeader } from '../../components/ui';
import { colors, spacing } from '../../theme';

const FAQ = [
  { q: '激活码在哪里查看？', a: '在「激活授权」页可以看到完整设备码并复制。申请、换机和客服核对都以完整设备码为准。' },
  { q: '为什么不能重复激活？', a: '激活码首次使用后会与本机设备码绑定。重复输入同一个码不会重复增加时长；续期请使用管理员新发的激活码。' },
  { q: '断网后还能用吗？', a: '首次激活必须联网；激活成功后可在到期前离线使用。免费试用需要保持联网，断网超过 15 秒会暂停试用。' },
  { q: '到期了还能继续用吗？', a: '到期后需要重新申请授权或使用新的激活码。旧码已经用在本机，不能靠重复输入恢复时长。' },
  { q: '手机丢了怎么办？', a: '本机授权不提供自助解绑。请联系管理员审核换机，每份授权仅支持一次换机；其他情况需要重新购买授权。' },
  { q: '付款凭证怎么获取？', a: '在订单里找到卡号与密码。付款或申请信息有问题，可联系客服。' },
];

export default function HelpScreen() {
  const router = useRouter();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <View style={s.screen}>
      <PageHeader title="帮助中心" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
        <Card>
          {FAQ.map((f, i) => (
            <Pressable key={f.q} onPress={() => setOpen(open === i ? null : i)}>
              <View style={s.item}>
                <Text style={s.q}>{f.q}</Text>
                <Text style={s.chevron}>{open === i ? '⌃' : '⌄'}</Text>
              </View>
              {open === i ? <Text style={s.a}>{f.a}</Text> : null}
            </Pressable>
          ))}
        </Card>

        <Card>
          <Text style={s.link} onPress={() => router.push('/support' as never)}>客服与反馈 ›</Text>
          <Text style={s.link} onPress={() => router.push('/security' as never)}>安全中心 ›</Text>
          <Text style={s.link} onPress={() => router.push('/about' as never)}>关于我们 ›</Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { padding: spacing.page },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 },
  q: { flex: 1, fontSize: 14.5, color: colors.text, lineHeight: 21 },
  chevron: { fontSize: 15, color: colors.textMute, marginLeft: 8 },
  a: { fontSize: 13, color: colors.textSub, lineHeight: 21, paddingBottom: 13 },
  link: { fontSize: 14.5, color: colors.primary, paddingVertical: 11 },
});