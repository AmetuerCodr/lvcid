import React from 'react';
import {
  useRef,
  useState,
  useEffect,
  useCallback
} from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import Tabs from "@/components/ui/tabs"
import { colors } from '@/utils/colors';
import { font, space } from '@/utils/sizes';
type TimerActiveState = "1" | "2" | "3";

type CountdownProps = {
  minutes: number,
  isPaused: boolean,
  timerState: TimerActiveState[],
  onProgress: (progress: number) => void;
  onEnd: (reset: () => void) => void;
}

const minutesToMillis = (min: number) => min * 1000 * 60;
const formatTime = (time: number): string => (time < 10 ? `0${time}` : `${time}`);


export const Countdown = ({
  minutes = 0.1,
  isPaused,
  onProgress,
  onEnd,
  timerState,
}: CountdownProps) => {
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);
  const [millis, setMillis] = useState<number>(minutesToMillis(minutes));
  const [dynamicTimerFontSize, setDynamicTimerFontSize] = useState<number>(32);
  const { width, height, fontScale } = useWindowDimensions();

  
  const reset = useCallback(() => {
    setMillis(minutesToMillis(minutes));
}, [minutes]);

  const countDown = useCallback(() => {
    setMillis((time) => {
      if (time === 0) {
        if (interval.current) clearInterval(interval.current);
        onEnd(reset);
        return time;
      }
      return time - 1000;
    });
  }, [onEnd, reset]);

  useEffect(() => {
    setMillis(minutesToMillis(minutes));
  }, [minutes]);

  useEffect(() => {
    const baseSize = Math.min(width, height);
    setDynamicTimerFontSize(baseSize * 0.25);
  });


  useEffect(() => {
    onProgress(millis / minutesToMillis(minutes));
  }, [millis, minutes, onProgress]);

  useEffect(() => {
    if (isPaused) {
      if (interval.current) clearInterval(interval.current);
      return;
    }

    interval.current = setInterval(countDown, 1000);

    return () => {
      if (interval.current) clearInterval(interval.current);
    };
  }, [isPaused, countDown]);

  function updateTimer (childData: object) {
    console.log(childData)
}

  const minute = Math.floor(millis / 1000 / 60) % 60;
  const seconds = Math.floor(millis / 1000) % 60;

  return (
    <View
      style={{
        // backgroundColor: 'rgba(94, 132, 226, 0.15)',
        borderRadius: space.lg,
        width: '90%',
        maxWidth: 750,
        height: '90%',
        maxHeight: 500,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(94, 132, 226, 0.3)',
        padding: 1,
        // paddingVertical: space.lg,
        // paddingHorizontal: space.xxxl
      }}>
      <Tabs/>
      <Text

        // padding: 4 * fontScale
        style={{
          fontSize: dynamicTimerFontSize,
          fontWeight: 'bold',
          fontVariant: ['tabular-nums'],
          color: colors.white,
          textAlign: 'center',
          letterSpacing: 4,
        }}>
        {formatTime(minute)}:{formatTime(seconds)}
      </Text>
    </View>
  );
};

  // TODO ONLY ALLOW FOR ONE TAB TO BE ACTIVE (HIGHLIGHTED WHITE) AT A TIME
  

