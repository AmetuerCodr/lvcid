import React from 'react';
import {
  useState,
  useEffect,
  useCallback
} from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import { colors } from '@/utils/colors';
import { space } from '@/utils/sizes';

type CountdownProps = {
  minutes: number,
  isPaused: boolean,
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
}: CountdownProps) => {
  const [millis, setMillis] = useState<number>(minutesToMillis(minutes));
  const [dynamicTimerFontSize, setDynamicTimerFontSize] = useState<number>(32);
  const { width, height, fontScale } = useWindowDimensions();

  
  const reset = useCallback(() => {
    setMillis(minutesToMillis(minutes));
  }, [minutes]);

  useEffect(reset, [reset]);

  useEffect(() => {
    const baseSize = Math.min(width, height);
    setDynamicTimerFontSize(baseSize * 0.25);
  });


  useEffect(() => {
    onProgress(millis / minutesToMillis(minutes));
  }, [millis, minutes, onProgress]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setMillis((time) => Math.max(0, time - 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused, minutes]);

  useEffect(() => {
    if (!isPaused && millis === 0) {
      onEnd(reset);
    }
  }, [isPaused, millis, onEnd, reset]);

  function updateTimer (childData: object) {
    console.log(childData)
}

  const minute = Math.floor(millis / 1000 / 60) % 60;
  const seconds = Math.floor(millis / 1000) % 60;

  return (
    <View
      style={{
        borderRadius: space.lg,
        width: '90%',
        maxWidth: 650,
        height: '60%',
        maxHeight: 500,
        margin: 10,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 1,
      }}>

      <Text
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
