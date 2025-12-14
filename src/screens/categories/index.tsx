import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { styles } from './styles';
import Icon from 'react-native-vector-icons/Ionicons';
import { fontSize, fonts } from '../../utils/Theme';
import { fetchCategoriesWithImages } from './api/categoryApi';
import { SearchResultItem as SearchResults } from './components/SearchResults';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInUp,
  SlideOutUp,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated';
import RenderItem from './components/RenderItem';
import { EmptyState } from './components/EmptyState';

let debounceTimer: any = null;

interface CategoryItem {
  id: string | number;
  name: string;
  image: string | null;
  movies: any[];
  movieTitle: string;
}

const Categories = ({ navigation }: any) => {
  const [query, setQuery] = useState('');
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isEmptyState, setIsEmptyState] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchCategoriesWithImages();
        setCategories(data);
      } catch (err) {
        console.log('Error fetching categories', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filtered = useMemo(() => {
    const lowerCaseQuery = query.toLowerCase().trim();

    if (!query || !lowerCaseQuery) {
      const uniqueItems = Array.from(
        new Map(categories.map(item => [item.movieTitle, item])).values(),
      );
      return uniqueItems;
    }

    const filteredItems = categories.filter(item =>
      item.movieTitle?.toLowerCase().includes(lowerCaseQuery),
    );

    const uniqueFilteredItems = Array.from(
      new Map(filteredItems.map(item => [item.movieTitle, item])).values(),
    );

    if (uniqueFilteredItems.length === 0 && query.length > 2) {
      setIsEmptyState(true);
    } else {
      setIsEmptyState(false);
    }

    return uniqueFilteredItems;
  }, [query, categories]);

  const handleSearchSubmit = () => {
    if (!query.trim()) return;
    setIsSearchActive(true);
    Keyboard.dismiss();
  };

  const handleBack = () => {
    setQuery('');
    setIsSearchActive(false);
  };

  const onMovieClick = (item: CategoryItem) => {
    const uniqueMovies = item.movies.filter(e => e.title === item.movieTitle);

    const generes = categories
      .filter(items => items.movieTitle === item.movieTitle)
      .map(items => items.name);

    uniqueMovies[0].generes = generes;

    navigation.navigate('MoviesDetails', { movie: uniqueMovies[0] });
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss();
        query.length > 1 && setIsSearchActive(true); // 👈 MAIN FIX
      }}
    >
      <View style={styles.container}>
        <Animated.View
          entering={FadeIn.duration(300)}
          exiting={FadeOut.duration(200)}
          style={{
            marginBottom: fontSize(25),
            width: '100%',
            height: fontSize(120),
            justifyContent: 'center',
            backgroundColor: '#fff',
          }}
        >
          {isSearchActive ? (
            <Animated.View
              entering={SlideInUp.duration(250)}
              exiting={SlideOutUp.duration(250)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 20,
              }}
            >
              <TouchableOpacity onPress={handleBack}>
                <Icon
                  name="arrow-back-outline"
                  size={fontSize(26)}
                  color="#000"
                />
              </TouchableOpacity>

              <Text
                style={{
                  fontSize: fontSize(16),
                  fontFamily: fonts.semiBold,
                  marginLeft: fontSize(15),
                }}
              >
                {filtered.length} items found
              </Text>
            </Animated.View>
          ) : (
            <Animated.View
              entering={FadeIn.duration(300)}
              style={styles.searchBox}
            >
              <Icon
                onPress={handleSearchSubmit}
                name="search-outline"
                size={fontSize(23)}
                color="#9A9A9F"
              />

              <TextInput
                placeholder="TV shows, movies and more"
                placeholderTextColor="#9A9A9F"
                style={styles.searchInput}
                value={query}
                onChangeText={setQuery}
                returnKeyType="search"
                onSubmitEditing={handleSearchSubmit}
                onBlur={() =>
                  query.length > 1
                    ? setIsSearchActive(true)
                    : setIsSearchActive(false)
                }
              />

              <TouchableOpacity
                style={{ padding: fontSize(5) }}
                onPress={() => setQuery('')}
              >
                <Icon
                  name="close-outline"
                  size={fontSize(28)}
                  color="#9A9A9F"
                />
              </TouchableOpacity>
            </Animated.View>
          )}
        </Animated.View>

        {query.length > 1 ? (
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            style={{ flex: 1 }}
          >
            <Text
              style={{
                marginBottom: fontSize(15),
                paddingLeft: fontSize(18),
              }}
            >
              Top Results
            </Text>

            <View
              style={{
                borderWidth: 1,
                borderColor: '#7b7878ff',
                marginHorizontal: 20,
                marginBottom: fontSize(10),
              }}
            />

            {isEmptyState ? (
              <EmptyState />
            ) : (
              <FlatList
                contentContainerStyle={{
                  flexGrow: 1,
                  paddingBottom: fontSize(90),
                }}
                data={filtered}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => (
                  <Animated.View
                    entering={SlideInUp.delay(80)}
                    exiting={FadeOut}
                  >
                    <SearchResults
                      item={item}
                      onPressOptions={() => onMovieClick(item)}
                      isSearhActive={isSearchActive}
                    />
                  </Animated.View>
                )}
              />
            )}
          </Animated.View>
        ) : (
          <FlatList
            data={categories}
            style={{ flex: 1 }}
            numColumns={2}
            keyExtractor={item => item.id.toString()}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Animated.View
                entering={ZoomIn}
                exiting={ZoomOut}
                style={{ flex: 1 }}
              >
                <RenderItem item={item} />
              </Animated.View>
            )}
          />
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

export default Categories;
