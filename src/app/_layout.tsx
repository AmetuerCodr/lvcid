import { DarkTheme, DefaultTheme, ThemeProvider, Stack } from 'expo-router';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Uniwind } from 'uniwind';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { useColorScheme } from '@/hooks/use-color-scheme';
import '@/global.css';

export default function Layout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <GluestackUIProvider mode="dark">
            <Stack screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: "#0D0C1D" },
            }} >
                 <Stack.Screen name="(tabs)" />
            </Stack>
          </GluestackUIProvider>
        </GestureHandlerRootView>
      </SafeAreaListener>
    </ThemeProvider>
  );
}
