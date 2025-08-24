import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withDelay } from 'react-native-reanimated';

export default function SplashScreen() {
  const router = useRouter();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    };
  });

  useEffect(() => {
    // Animate logo entrance
    opacity.value = withSpring(1);
    scale.value = withSpring(1);

    // Navigate to auth after animation
    const timer = setTimeout(() => {
      router.replace('/(auth)/login');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#1E40AF', '#7C3AED']}
      style={styles.container}
    >
      <Animated.View style={[styles.content, animatedStyle]}>
        <Animated.Text style={styles.logo}>Planaa</Animated.Text>
        <Animated.Text style={styles.tagline}>Plan. Register. Attend.</Animated.Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    fontFamily: 'Inter-Bold',
  },
  tagline: {
    fontSize: 18,
    color: '#E5E7EB',
    opacity: 0.9,
    fontFamily: 'Inter-Regular',
  },
});