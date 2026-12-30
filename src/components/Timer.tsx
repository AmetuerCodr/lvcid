import { useEffect, useId, useRef, useState } from 'react';
import { StyleSheet, View, Text, Vibration } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { ProgressBar } from 'react-native-paper';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { Countdown } from '@/components/ui/countdown';
import { LvButton } from '@/components/ui/LvButton';
import { colors } from '@/utils/colors';
import { space, font } from '@/utils/sizes';
import { PATTERN } from '@/utils/patterns';
import { Timing } from './Timing';
import Tabs from '@/components/ui/mytabs';
import type { SelectedTabs } from '@/components/ui/mytabs';

import { Button, ButtonText } from '@/components/ui/button';


type TimerProps = {
  focusSubject: string | null;
  clearSubject: () => void;
  onTimerEnd: (subject: string) => void;
};


export const Timer = ({ focusSubject, clearSubject, onTimerEnd }: TimerProps) => {
  
  const [isStarted, setIsStarted] = useState(false);
  const [progress, setProgress] = useState(1);
  const [minutes, setMinutes] = useState(25);
  const [timerMode, setTimerMode] = useState<SelectedTabs>("pomodoro");
  const buttonScale = useSharedValue(1);
  const buttonAnimation = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.get() }],
  }));

  const wakeLockId = useId();
  const wakeLockRequest = useRef(0);

  useEffect(() => {
    // A remount can start a new request while the previous one is still pending.
    const tag = `timer-${wakeLockId}-${++wakeLockRequest.current}`;
    const activation = activateKeepAwakeAsync(tag).then(
      () => true,
      () => false,
    );

    return () => {
      void activation
        .then((activated) => {
          if (activated) return deactivateKeepAwake(tag);
        })
        .catch((error: unknown) => {
          console.warn('Failed to release the timer wake lock', error);
        });
    };
  }, [wakeLockId]);

  const onEnd = (reset: () => void) => {
    Vibration.vibrate(PATTERN);
    setIsStarted(false);
    setProgress(1);
    reset();
    if (focusSubject !== null) {
      onTimerEnd(focusSubject);
    }
  };

  const modes: Record<SelectedTabs, number> = {
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 10
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 0.45, justifyContent: 'center', alignItems: 'center' }}>

        <Tabs
          selectedMode={timerMode}
          onModeChange={(item) => {
            if (item === timerMode) return;
            setIsStarted(false);
            setTimerMode(item);
            setMinutes(modes[item]);
          }}
        />
        <Countdown
          minutes={minutes}
          isPaused={!isStarted}
          onProgress={setProgress}
          onEnd={onEnd}
        />
      </View>
      
      <View style={{ flex: 0.15, justifyContent: "center", alignItems: "center" }}>
        <Animated.View style={buttonAnimation}>
          <Button
            onPress={() => {
              setIsStarted((started) => !started);
              buttonScale.set(
                withSequence(
                  withTiming(0.96, { duration: 75 }),
                  withTiming(1, { duration: 145, easing: Easing.out(Easing.cubic) }),
                ),
              );
            }}
            variant={'default'}
            size="lg"
            style={[styles.timerButton, !isStarted && styles.startButton]}
          >
            <ButtonText style={[styles.buttonText, !isStarted && styles.startButtonText]}>
              {isStarted ? 'Paused' : 'Start'}
            </ButtonText>
          </Button>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  timerButton: {
    minWidth: 256,
    minHeight: 80,
    paddingHorizontal: 32,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButton: {
    backgroundColor: '#FFFFFF',
  },
  startButtonText: {
    color: '#171717',
  },
  buttonText: {
    fontSize: 20
  }
});
