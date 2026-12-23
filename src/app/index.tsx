import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { View, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../utils/colors';
import { space, font } from '../utils/sizes';
import { Focus } from '@/components/Focus';
import { Timer } from '@/components/Timer';
import { FocusHistory } from '@/components/Focushistory';



export default function App() {
  const [currentSubject, setCurrentSubject] = useState<string | null>(null);
  const [focusHistory, setFocusHistory] = useState<string[]>([]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle='light-content' backgroundColor={colors.darkBlue} />
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: colors.darkBlue,
          paddingHorizontal: space.lg
        }}>
        {!currentSubject ? (
          <>
            <Focus addSubject={setCurrentSubject} />
            <FocusHistory history={focusHistory} />
          </>
        ) : (
          <Timer
            focusSubject={currentSubject}
            onTimerEnd={(subject: string) => {
              setFocusHistory([...focusHistory, subject]);
            }}
            clearSubject={() => setCurrentSubject(null)}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
