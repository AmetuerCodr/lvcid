import { useState } from 'react';
import { View, Text, Vibration } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import { useKeepAwake } from 'expo-keep-awake';
import { Countdown } from '@/components/ui/countdown';
import { LvButton } from '@/components/ui/LvButton';
import { colors } from '@/utils/colors';
import { space, font } from '@/utils/sizes';
import { PATTERN } from '@/utils/patterns';
import { Timing } from './Timing';
import Tabs from '@/components/ui/mytabs';
import type { SelectedTabs } from '@/components/ui/mytabs';


type TimerProps = {
  focusSubject: string | null;
  clearSubject: () => void;
  onTimerEnd: (subject: string) => void;
};


export const Timer = ({ focusSubject, clearSubject, onTimerEnd }: TimerProps) => {
  
  const [isStarted, setIsStarted] = useState(false);
  const [minutes, setMinutes] = useState(25);
  const [timerMode, setTimerMode] = useState<SelectedTabs>("pomodoro");

  useKeepAwake();

  const onEnd = (reset: () => void) => {
    Vibration.vibrate(PATTERN);
    setIsStarted(false);
    setProgress(1);
    reset();
    if (focusSubject !== null) {
      onTimerEnd(focusSubject);
    }
  };

  console.log(timerMode);

  const modes: Record<SelectedTabs, number> = {
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 10
  }

  const names: Record<SelectedTabs, string> = {
    pomodoro: "Pomodoro",
    shortBreak: "Short Break",
    longBreak: "Long Break"
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 0.45, justifyContent: 'center', alignItems: 'center' }}>

        {/*<Tabs onModeChange={setTimerMode} />*/}

        <Tabs onModeChange={(item) => {
          setTimerMode(item);
          setMinutes(modes[item]);

        } } />
        <Countdown
          minutes={minutes}
          isPaused={!isStarted}
          onProgress={setProgress}
          onEnd={onEnd}
        />
      </View>

      <View style={{ flex: 0.15, alignItems: 'center', paddingTop: space.lg }}>
        <Text
          style={{
            color: colors.textMuted,
            fontSize: font.md * 0.85,
            textTransform: 'uppercase',
            letterSpacing: 1,
            marginBottom: space.sm,
            marginTop: space.sm * 2
          }}>
          Set Duration (min)
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Timing onChangeTime={setMinutes} />
        </View>
      </View>

      

      <View style={{ flex: 0.25, justifyContent: "center", alignItems: "center" }}>
        {!isStarted ? (
          <LvButton
            title="Start"
            onPress={() => setIsStarted(!isStarted)}
            style={{ borderColor: colors.accentGreen }}
            textStyle={{ color: colors.accentGreen }}
          />
        ) : (
          <LvButton
            title="Pause"
            onPress={() => setIsStarted(!isStarted)}
            style={{ borderColor: colors.accentYellow, width: 100, height: 50, }}
            textStyle={{ color: colors.accentYellow }}
          />
        )}
      </View>

      {/*<View style={{ flex: 0.1, justifyContent: 'center', alignItems: 'center', paddingBottom: space.md }}>
        <LvButton
          size={75}
          title="✖"
          onPress={clearSubject}
          style={{ borderColor: colors.accent }}
          textStyle={{ color: colors.accent }}
        />
      </View>*/}
    </View>
  );
};
