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
import YoutubePlayer, { YoutubeIframeRef } from 'react-native-youtube-iframe';

import { fetchMovieVideos } from './api/videoapi';
import { colors } from '../../utils/Theme';
import { getDynamicStyles } from './styles';

const MovieDetailScreen = ({ route, navigation }: any) => {
  const movie = route.params.movie;

  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const styles = getDynamicStyles(width, height, isLandscape);

  const playerRef = useRef<YoutubeIframeRef>(null);

  const [trailerId, setTrailerId] = useState<string | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    fetchMovieVideos(movie.id).then(id => {
      setTrailerId(id);
    });
  }, [movie.id]);

  useEffect(() => {
    setPlaying(showPlayer);
  }, [showPlayer]);

  const openTrailer = () => setShowPlayer(true);
  const closeTrailer = () => setShowPlayer(false);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

  StatusBar.setTranslucent(true);
  StatusBar.setBackgroundColor('transparent');

  const backgroundColors = [
    colors.geners1,
    colors.geners2,
    colors.geners3,
    colors.geners4,
  ];

  return (
    <>
      <View style={styles.mainContainer}>
        <StatusBar barStyle="light-content" translucent />

        {/* 🔙 BACK BUTTON */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <Icon name="chevron-back" size={32} color="#fff" />
          <Text style={styles.watchLabel}>Watch</Text>
        </TouchableOpacity>

        {/* 🎬 LEFT PANEL */}
        <View style={styles.leftPanel}>
          <FastImage
            source={{ uri: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}` }}
            style={styles.backdrop}
          />

          <LinearGradient
            colors={['rgba(0,0,0,0.7)', 'transparent']}
            style={styles.gradient}
          />

          <View style={styles.headerContent}>
            <Text style={styles.movieTitle}>{movie.title}</Text>
            <Text style={styles.movieDate}>
              In Theaters {formatDate(movie.release_date)}
            </Text>

            <TouchableOpacity style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Get Tickets</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} onPress={openTrailer}>
              <Icon name="play" size={22} color="#fff" />
              <Text style={styles.secondaryText}>Watch Trailer</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 📄 RIGHT PANEL */}
        <ScrollView
          style={styles.rightPanel}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>Genres</Text>
          <View style={styles.genreContainer}>
            {movie.generes.map((g: string, i: number) => (
              <View
                key={i}
                style={[
                  styles.genrePill,
                  { backgroundColor: backgroundColors[i % backgroundColors.length] },
                ]}
              >
                <Text style={styles.genreText}>{g}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.overview}>{movie.overview}</Text>

          
        </ScrollView>
      </View>
      {/* ▶️ TRAILER MODAL */}
      <Modal
  visible={showPlayer}
  animationType="fade"
  transparent={false}
  statusBarTranslucent={true}
  presentationStyle="fullScreen"
  hardwareAccelerated
>
  <View style={styles.playerContainer}>
    <TouchableOpacity style={styles.doneBtn} onPress={closeTrailer}>
      <Text style={{ color: '#fff', fontSize: 18 }}>Done</Text>
    </TouchableOpacity>

    {trailerId && (
      <YoutubePlayer
        ref={playerRef}
        height={height}
        width={width}
        videoId={trailerId}
        play={playing}
        mute={false}
        onChangeState={state => {
          if (state === 'ended') closeTrailer();
        }}
      />
    )}
  </View>
</Modal>

    </>
  );
};

export default MovieDetailScreen;
