import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { navigate } from '../../../navigation/NavigationUtil';
import { fonts, fontSize } from '../../../utils/Theme';

const RenderItem = ({ item }: any) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigate('MovieListByCategory', { cat: item })}
    >
      <ImageBackground
        source={{ uri: item.image }}
        imageStyle={styles.cardImage}
        style={styles.card}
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
  /* 🟪 Category card */
  card: {
    width: fontSize(180),
    height: fontSize(130),
    borderRadius: fontSize(14),
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
});
