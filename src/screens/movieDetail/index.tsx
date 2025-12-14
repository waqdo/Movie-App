import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Modal,
  useWindowDimensions,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { fetchMovieVideos } from './api/videoapi';
import { colors } from '../../utils/Theme';
import YoutubePlayer, { YoutubeIframeRef } from 'react-native-youtube-iframe';
import { getDynamicStyles } from './styles';

const MovieDetailScreen = ({ route, navigation }: any) => {
  const movie = route.params.movie;

  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const styles = getDynamicStyles(width, height, isLandscape);

  const playerRef = useRef<YoutubeIframeRef>(null);
  const [trailer, setTrailer] = useState<string | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    fetchMovieVideos(movie.id).then(url => {
      setTrailer(url);
    });
  }, [movie.id]);

  useEffect(() => {
    if (showPlayer && trailer) {
      setPlaying(true);
    } else {
      setPlaying(false);
    }
  }, [showPlayer, trailer]);

  const openTrailer = () => {
    setShowPlayer(true);
    setPlaying(true);
  };
  const closeTrailer = () => setShowPlayer(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formattedDate = formatDate(movie.release_date);

  const backgroundColors = [
    colors.geners1,
    colors.geners2,
    colors.geners3,
    colors.geners4,
  ];

  StatusBar.setTranslucent(true);
  StatusBar.setBackgroundColor('transparent');

  return (
    <>
      <View style={{ flex: 1, backgroundColor: '#000' }}>
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle="light-content"
        />

        <View pointerEvents="box-none">
          <FastImage
            pointerEvents="none"
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
            }}
            style={styles.backdrop}
          />

          <LinearGradient
            pointerEvents="none"
            colors={['rgba(0,0,0,0.6)', 'transparent']}
            style={styles.gradient}
          />
        </View>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <Icon name="chevron-back" size={32} color="#fff" />
          <Text style={styles.watchLabel}>Watch</Text>
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <Text style={styles.movieTitle}>{movie.title}</Text>
          <Text style={styles.movieDate}>In Theaters {formattedDate}</Text>
          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryText}>Get Tickets</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={openTrailer}>
            <Icon name="play" size={22} color="#FFFFFF" />
            <Text style={styles.secondaryText}>Watch Trailer</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.sheet}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
        >
          <Text style={styles.sectionTitle}>Genres</Text>
          <View style={styles.genreContainer}>
            {movie?.generes?.map((i: any, index: number) => (
              <View
                key={index}
                style={[
                  styles.genrePill,
                  {
                    backgroundColor:
                      backgroundColors[index % backgroundColors.length],
                  },
                ]}
              >
                <Text style={styles.genreText}>{i}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.overview}>{movie.overview}</Text>

          <View style={{ paddingBottom: 140 }} />
        </ScrollView>
      </View>

      <Modal visible={showPlayer} animationType="fade" style={styles.modal}>
        <View style={styles.playerContainer}>
          <TouchableOpacity style={styles.doneBtn} onPress={closeTrailer}>
            <Text style={{ color: '#fff', fontSize: 18 }}>Done</Text>
          </TouchableOpacity>

          {trailer ? (
            <YoutubePlayer
              ref={playerRef}
              height={height}
              videoId={trailer}
              play={playing}
              mute={false}
              webViewStyle={{ opacity: 0.99 }}
              onChangeState={state => {
                if (state === 'ended') {
                  closeTrailer();
                }
              }}
            />
          ) : (
            <Text style={{ color: '#fff', textAlign: 'center' }}>
              Loading trailer…
            </Text>
          )}
        </View>
      </Modal>
    </>
  );
};

export default MovieDetailScreen;
