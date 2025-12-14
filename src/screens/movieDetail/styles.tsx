import { StatusBar, StyleSheet } from 'react-native';
import { fontSize } from './../../utils/Theme';
export const getDynamicStyles = (
  width: number,
  height: number,
  isLandscape: boolean,
) => {
  const IMAGE_HEIGHT = isLandscape ? height * 0.9 : height * 0.65;

  const SHEET_OFFSET = isLandscape ? 90 : 100;
  const SHEET_TOP = IMAGE_HEIGHT - SHEET_OFFSET;
  const SHEET_HEIGHT = height - SHEET_TOP;
  const STATUS_BAR_HEIGHT = StatusBar.currentHeight || 40;
  const SAFE_TOP_SPACING = STATUS_BAR_HEIGHT + 10;
  const CONTROL_ZINDEX = 100;

  return StyleSheet.create({
    backdrop: {
      width: '100%',
      height: IMAGE_HEIGHT,
      position: 'absolute',
      top: 0,
    },
    gradient: {
      width: '100%',
      height: IMAGE_HEIGHT,
      position: 'absolute',
      top: 0,
    },

    backBtn: {
      position: 'absolute',
      top: SAFE_TOP_SPACING,
      left: 15,
      zIndex: 9999,
      elevation: 20,
      flexDirection: 'row',
    },

    headerContent: {
      position: 'absolute',
      bottom: SHEET_HEIGHT + 20,
      zIndex: CONTROL_ZINDEX,
      elevation: 20,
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
      fontSize: isLandscape ? 28 : 32,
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
      marginBottom: fontSize(20),
      alignItems: 'center',
      width: isLandscape ? '50%' : '70%',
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
      width: isLandscape ? '50%' : '70%',
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 10,
    },
    secondaryText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '500',
    },

    sheet: {
      position: 'absolute',
      top: SHEET_TOP,
      backgroundColor: '#fff',
      height: SHEET_HEIGHT,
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

    modal: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    playerContainer: {
      flex: 1,
      backgroundColor: '#040404ff',
      justifyContent: 'center',
    },
    doneBtn: {
      position: 'absolute',
      top: SAFE_TOP_SPACING,
      left: 20,
      zIndex: CONTROL_ZINDEX,
    },
  });
};
