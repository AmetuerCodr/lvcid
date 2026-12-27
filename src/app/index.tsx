import { useState } from 'react';
import { View, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/utils/colors';
import { space } from '@/utils/sizes';
import { Focus } from '@/components/Focus';
import { Timer } from '@/components/Timer';
import { FocusHistory } from '@/components/Focushistory';



export default function App() {
  const [currentSubject, setCurrentSubject] = useState<string | null>(null);
  const [focusHistory, setFocusHistory] = useState<string[]>([]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle='light-content' />
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: colors.zinc,
          paddingHorizontal: space.lg
        }}>
        <View></View>
        {(
          <Timer
            focusSubject={currentSubject}
            onTimerEnd={(subject: string) => {
              setFocusHistory((history) => [...history, subject]);
            }}
            clearSubject={() => setCurrentSubject(null)}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
{/*<Focus addSubject={setCurrentSubject} />
<FocusHistory history={focusHistory} />*/}
