import { StyleSheet, StatusBar } from 'react-native';

export const getDynamicStyles = (
  width: number,
  height: number,
  isLandscape: boolean,
) => {
  const STATUS_BAR_HEIGHT = StatusBar.currentHeight || 40;

  return StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: '#000',
      flexDirection: isLandscape ? 'row' : 'column',
    },

    /* 🔙 BACK */
    backBtn: {
      position: 'absolute',
      top: STATUS_BAR_HEIGHT + 10,
      left: 15,
      zIndex: 9999,
      flexDirection: 'row',
      alignItems: 'center',
    },
    watchLabel: {
      color: '#fff',
      fontSize: 22,
      marginLeft: 10,
    },

    /* 🎬 LEFT */
    leftPanel: {
      width: isLandscape ? '50%' : '100%',
      height: isLandscape ? '100%' : height * 0.65,
    },
    backdrop: {
      width: '100%',
      height: '100%',
      position: 'absolute',
    },
    gradient: {
      ...StyleSheet.absoluteFillObject,
    },
    headerContent: {
      position: 'absolute',
      bottom: 40,
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    movieTitle: {
      color: '#fff',
      fontSize: isLandscape ? 28 : 32,
      fontWeight: '700',
      marginBottom: 6,
    },
    movieDate: {
      color: '#ddd',
      marginBottom: 20,
    },
    primaryBtn: {
      backgroundColor: '#61C3F2',
      paddingVertical: 12,
      borderRadius: 8,
      width: '70%',
      alignItems: 'center',
      marginBottom: 12,
    },
    primaryText: {
      color: '#fff',
      fontWeight: '600',
    },
    secondaryBtn: {
      borderWidth: 1.5,
      borderColor: '#fff',
      paddingVertical: 12,
      borderRadius: 8,
      width: '70%',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 10,
    },
    secondaryText: {
      color: '#fff',
      fontSize: 16,
    },

    /* 📄 RIGHT */
    rightPanel: {
      width: isLandscape ? '50%' : '100%',
      flex: 1,
      backgroundColor: '#fff',
      padding: 20,
      borderTopLeftRadius: isLandscape ? 0 : 28,
      borderTopRightRadius: isLandscape ? 0 : 28,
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

    /* ▶️ PLAYER */
    playerContainer: {
      flex: 1,
      backgroundColor: '#000',
      //justifyContent: 'center',
    },
    doneBtn: {
      position: 'absolute',
      top: STATUS_BAR_HEIGHT + 10,
      left: 20,
      zIndex: 10,
    },
  });
};
