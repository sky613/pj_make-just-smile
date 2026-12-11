import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BillingProvider } from '../features/purchases/BillingProvider';
import { useAppColors } from '../theme';

export default function RootLayout() {
  const colors = useAppColors();

  return (
    <SafeAreaProvider>
      <BillingProvider>
        <StatusBar style="auto" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        />
      </BillingProvider>
    </SafeAreaProvider>
  );
}
