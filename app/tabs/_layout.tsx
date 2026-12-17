import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { colors } from '../../theme';

type TabKey = 'index' | 'services' | 'todo' | 'messages' | 'profile';

/**
 * 显式指定本组的初始路由（expo-router 通过 layout 导出的 `unstable_settings`
 * 推导 anchor）。root layout 没有 group 名，`matchGroupName` 推不出 anchor，
 * 空路径 `geshui:///` 就会落到 +not-found（Unmatched Route）。
 */
export const unstable_settings = {
  anchor: 'index',
};

const TABS: { key: TabKey; label: string; icon: keyof typeof MaterialCommunityIcons.glyphMap }[] = [
  { key: 'index', label: '首页', icon: 'home' },
  { key: 'services', label: '服务', icon: 'view-grid-outline' },
  { key: 'todo', label: '待办', icon: 'checkbox-marked-circle-outline' },
  { key: 'messages', label: '消息', icon: 'email-outline' },
  { key: 'profile', label: '我的', icon: 'account-circle-outline' },
];

export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMute,
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopWidth: StyleSheet.hairlineWidth,
            borderTopColor: colors.line,
            height: 56,
            paddingBottom: 6,
            paddingTop: 6,
          },
          tabBarLabelStyle: { fontSize: 11 },
          headerShown: false,
        }}
      >
        {TABS.map((t) => (
          <Tabs.Screen
            key={t.key}
            name={t.key}
            options={{
              tabBarLabel: t.label,
              tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons name={t.icon} size={size} color={color} />
              ),
            }}
          />
        ))}
      </Tabs>
    </View>
  );
}