import { Dimensions, StatusBar, StyleSheet } from "react-native";
const { width, height } = Dimensions.get('window');
const IMAGE_HEIGHT = height * 0.55;


export const styles = StyleSheet.create({
  backdrop: {
    width: '100%',
    height: IMAGE_HEIGHT,
    position: 'absolute',
  },
  gradient: {
    width: '100%',
    height: IMAGE_HEIGHT,
    position: 'absolute',
    top: 0,
  },
  backBtn: {
    position: 'absolute',
    top: (StatusBar.currentHeight || 40) + 10,
    left: 15,
    zIndex: 20,
    flexDirection: 'row',
  },

  headerContent: {
    position: 'absolute',
    bottom: IMAGE_HEIGHT - 70,
    zIndex: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: width,
  },

  watchLabel: {
    color: '#fff',
    fontSize: 22,

    marginLeft: 15,
  },

  movieTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 5,
  },

  movieDate: {
    color: '#ddd',
    fontSize: 14,
    marginBottom: 20,
  },

  primaryBtn: {
    backgroundColor: '#61C3F2',
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
    width: '70%',
  },
  primaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },

  secondaryBtn: {
    borderWidth: 1.5,
    borderColor: '#fff',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    width: '70%',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  secondaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },

  /* ⭐ BOTTOM SHEET */
  sheet: {
    position: 'absolute',
    top: IMAGE_HEIGHT - 40,
    backgroundColor: '#fff',
    height: height * 0.6,
    width: '100%',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
  },

  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  genrePill: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  genreText: {
    color: '#fff',
    fontWeight: '600',
  },

  overview: {
    fontSize: 16,
    color: '#444',
    lineHeight: 22,
  },

  /* ⭐ TRAILER PLAYER */
  playerContainer: {
    flex: 1,
    backgroundColor: '#040404ff',
    //alignItems: 'center',
    //justifyContent: 'center',
    
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  doneBtn: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 20,
  },
});
