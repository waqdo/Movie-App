import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { fonts, fontSize } from '../../../utils/Theme';

const AnimatedFastImage = Animated.createAnimatedComponent(FastImage);

interface Props {
  item: any;
  onPress: () => void;
}

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

const CARD_WIDTH_PERCENTAGE = 0.9;
const ASPECT_RATIO = 16 / 9;

const getResponsiveStyles = (currentWidth: number) => {
  const cardWidth = currentWidth * CARD_WIDTH_PERCENTAGE;
  const cardHeight = cardWidth / ASPECT_RATIO;

  return StyleSheet.create({
    cardContainer: {
      width: currentWidth,
      alignItems: 'center',
    },
    card: {
      width: cardWidth,
      height: cardHeight,
      borderRadius: 14,
      overflow: 'hidden',
      marginBottom: fontSize(20),
      backgroundColor: '#1a1a1a',
    },
  });
};

const MovieCard: React.FC<Props> = ({ item, onPress }) => {
  const { width } = useWindowDimensions();
  const currentStyles = getResponsiveStyles(width);

  const [loaded, setLoaded] = useState(false);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const handleImageLoaded = () => {
    setLoaded(true);
    opacity.value = withTiming(1, { duration: 350 });
  };

  return (
    <Pressable
      onPressIn={() => (scale.value = withSpring(0.95))}
      onPressOut={() => (scale.value = withSpring(1))}
      onPress={onPress}
      android_ripple={{ color: '#ffffff20' }}
      style={currentStyles.cardContainer}
    >
      <Animated.View style={[currentStyles.card, animatedStyle]}>
        {!loaded && <View style={styles.skeleton} />}
        <AnimatedFastImage
          source={{ uri: `${IMAGE_BASE}${item.backdrop_path}` }}
          style={[styles.image, fadeStyle]}
          onLoad={handleImageLoaded}
          resizeMode={FastImage.resizeMode.cover}
        />

        <View style={styles.overlay}>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
};

export default MovieCard;

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },

  skeleton: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2a2a2a',
  },

  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: fontSize(14),
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  title: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize(18),
    color: '#fff',
    fontWeight: '600',
  },
});
