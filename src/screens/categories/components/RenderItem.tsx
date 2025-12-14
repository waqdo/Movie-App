import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import React from 'react';
import { navigate } from '../../../navigation/NavigationUtil';
import { fonts, fontSize } from '../../../utils/Theme';

const CARD_WIDTH_PERCENTAGE = 0.45;
const ASPECT_RATIO = 4 / 3;

const getResponsiveStyles = (currentWidth: number) => {
  const cardWidth = currentWidth * CARD_WIDTH_PERCENTAGE;
  const cardHeight = cardWidth / ASPECT_RATIO;

  return StyleSheet.create({
    card: {
      width: cardWidth,
      height: cardHeight,
      borderRadius: fontSize(14),
      overflow: 'hidden',
      justifyContent: 'flex-end',
      marginHorizontal: fontSize(5),
      marginBottom: fontSize(10),
    },
  });
};

const RenderItem = ({ item }: any) => {
  const { width, height } = useWindowDimensions();
  const currentStyles = getResponsiveStyles(width);

  return (
    <TouchableOpacity
      style={{ alignItems: 'center' }}
      activeOpacity={0.8}
      onPress={() => navigate('MovieListByCategory', { cat: item })}
    >
      <ImageBackground
        source={{ uri: item.image }}
        imageStyle={styles.cardImage}
        style={currentStyles.card}
      >
        <View style={styles.overlay} />
        <Text style={styles.cardTitle}>{item.name}</Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  cardImage: {
    borderRadius: fontSize(14),
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.30)',
  },

  cardTitle: {
    color: '#fff',
    fontSize: fontSize(15),
    fontFamily: fonts.semiBold,
    padding: fontSize(10),
  },
});
