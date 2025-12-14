import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { fonts, fontSize } from '../../../utils/Theme';

export const SearchResultItem: React.FC<{
  item: any;
  onPressOptions: () => void;
  isSearhActive: boolean;
}> = ({ item, onPressOptions, isSearhActive }) => (
  <TouchableOpacity
    disabled={!isSearhActive}
    style={styles.resultItemContainer}
    onPress={onPressOptions}
    activeOpacity={0.7}
  >
    <Image
      source={{ uri: item.image }}
      style={styles.posterImage}
      resizeMode="cover"
    />

    <View style={styles.textContainer}>
      <Text style={styles.titleText} numberOfLines={1}>
        {item.movieTitle}
      </Text>
      <Text style={styles.subtitleText} numberOfLines={1}>
        {item.name}
      </Text>
    </View>

    <TouchableOpacity style={styles.optionsButton}>
      <Icon name="ellipsis-horizontal" size={fontSize(24)} color="#007AFF" />
    </TouchableOpacity>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  resultItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: fontSize(10),
    paddingVertical: fontSize(10),
    marginBottom: 1,
  },

  posterImage: {
    width: fontSize(160),
    height: fontSize(130),
    borderRadius: fontSize(8),
    marginRight: fontSize(15),
  },

  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    fontSize: fontSize(17),
    fontFamily: fonts.regular,
    color: '#202C43',
    fontWeight: '500',
  },
  subtitleText: {
    fontSize: fontSize(14),
    fontFamily: fonts.regular,
    color: '#DBDBDF',
  },

  optionsButton: {
    paddingVertical: fontSize(5),
    marginLeft: fontSize(30),
  },
});
