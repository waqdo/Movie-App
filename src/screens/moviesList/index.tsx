import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/EvilIcons';
import { fonts, fontSize } from '../../utils/Theme';
import { fetchMovies } from './api/movieListApi';
import MovieCard from './components/MovieCard';

const Watch = ({ navigation }: any) => {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    fetchMovies()
      .then(setMovies)
      .catch(err => console.error(err));
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: any }) => (
      <MovieCard
        item={item}
        onPress={() => navigation.navigate('MediaLibrary')}
      />
    ),
    [navigation],
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Watch</Text>
        <TouchableOpacity onPress={() => navigation.navigate('MediaLibrary')}>
          <Icon name="search" size={30} color="rgba(123,118,118,1)" />
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <FlatList
        data={movies}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        removeClippedSubviews
        initialNumToRender={4}
        maxToRenderPerBatch={5}
        windowSize={5}
      />
    </View>
  );
};

export default Watch;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: fontSize(30),
  },

  headerContainer: {
    height: fontSize(80),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: fontSize(20),
    backgroundColor: '#fff',
  },

  headerText: {
    fontFamily: fonts.regular,
    fontSize: fontSize(16),
    fontWeight: '600',
    color: '#000',
  },

  listContent: {
    paddingTop: fontSize(30),
    alignItems: 'center',
  },
});
