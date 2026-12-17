import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#F5F6F8' },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="detail" />
        <Stack.Screen name="results" />
        <Stack.Screen name="calculation" />
        <Stack.Screen name="about/index" />
        <Stack.Screen name="about/hotspots" />
        <Stack.Screen name="about/license-activate" />
        <Stack.Screen name="about/license-apply" />
        <Stack.Screen name="about/license-buy" />
        <Stack.Screen name="about/text-position" />
        <Stack.Screen name="admin/index" />
        <Stack.Screen name="bankcard/index" />
        <Stack.Screen name="bankcard/add" />
        <Stack.Screen name="care/index" />
        <Stack.Screen name="employment/index" />
        <Stack.Screen name="employment/edit" />
        <Stack.Screen name="family/index" />
        <Stack.Screen name="family/add" />
        <Stack.Screen name="feedback" />
        <Stack.Screen name="help/index" />
        <Stack.Screen name="login/index" />
        <Stack.Screen name="personal/index" />
        <Stack.Screen name="personal/basic" />
        <Stack.Screen name="personal/otherid" />
        <Stack.Screen name="personal/otherid-add" />
        <Stack.Screen name="personal/taxbenefit" />
        <Stack.Screen name="personal/taxbenefit-add" />
        <Stack.Screen name="security/index" />
        <Stack.Screen name="support" />
      </Stack>
    </SafeAreaProvider>
  );
}