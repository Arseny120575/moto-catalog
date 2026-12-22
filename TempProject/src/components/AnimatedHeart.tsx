import React, { useEffect } from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, ReduceMotion } from 'react-native-reanimated';

type Props = {
  selected: boolean;
  size?: number;
};

export function AnimatedHeart({ selected, size = 24 }: Props) {
  const scale = useSharedValue(selected ? 1.5 : 1);

  useEffect(() => {
    scale.value = withTiming(selected ? 1.2 : 1, {
      duration: 160,
      reduceMotion: ReduceMotion.System,
    });
  }, [selected, scale]);

  const motionStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.Text style={[{ fontSize: size }, motionStyle]}>
      {selected ? '❤️' : '🤍'}
    </Animated.Text>
  );
}