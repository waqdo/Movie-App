import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
  Modal,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { fetchMovieVideos } from './api/videoapi';
import { colors, fontSize } from '../../utils/Theme';
import YoutubePlayer, { YoutubeIframeRef } from 'react-native-youtube-iframe';
import { useRef } from 'react';
import { styles } from './styles';


const { width, height } = Dimensions.get('window');

const MovieDetailScreen = ({ route, navigation }: any) => {
  const movie = route.params.movie;
  const playerRef = useRef<YoutubeIframeRef>(null);
  const [trailer, setTrailer] = useState<string | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const [playing, setPlaying] = useState(false);

  console.log(movie, 'moviedetails');
  useEffect(() => {
    fetchMovieVideos(movie.id).then(url => {
      console.log('TRAILER URL (FIXED):', url);
      setTrailer(url);
    });
  }, []);

  useEffect(() => {
  if (showPlayer && trailer) {
    setPlaying(true);
  } else {
    setPlaying(false);
  }
}, [showPlayer, trailer]);


  const openTrailer = () => {setShowPlayer(true); setPlaying(true);};
  const closeTrailer = () => setShowPlayer(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Usage:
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
    <View style={{ flex: 1, backgroundColor: '#000', }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* ⭐ TOP POSTER IMAGE */}
      <FastImage
        source={{
          uri: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
        }}
        style={styles.backdrop}
      />

      {/* ⭐ GRADIENT OVERLAY */}
      <LinearGradient
        colors={['rgba(0,0,0,0.6)', 'transparent']}
        style={styles.gradient}
      />
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.navigate('MainNavigator')}
      >
        <Icon name="chevron-back" size={32} color="#fff" />
        <Text style={styles.watchLabel}>Watch</Text>
      </TouchableOpacity>
      {/* ⭐ TEXT + BUTTONS ON TOP OF IMAGE */}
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

      {/* ⭐ WHITE BOTTOM SHEET */}
      <ScrollView style={styles.sheet} showsVerticalScrollIndicator={false}>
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

        <View style={{ height: 50 }} />
      </ScrollView>

      {/* 🎬 FULLSCREEN TRAILER PLAYER */}
      

    </View>
    <Modal visible={showPlayer} animationType="fade" style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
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


