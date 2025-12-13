import { Dimensions, StyleSheet } from "react-native";
import { fonts, fontSize } from "../../utils/Theme";



export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FA',
  },

  /* 🔍 Search bar */
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECEEF3',
    marginHorizontal: fontSize(20),
    padding: fontSize(12),
    borderRadius: fontSize(35),
  },
  searchInput: {
    marginLeft: fontSize(10),
    fontSize: fontSize(14),
    fontFamily: fonts.regular,
    flex: 1,
    color: '#000',
  },

  /* 🎞 Grid */
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: fontSize(20),
    marginTop: fontSize(20),
  },

  listContent: {
    paddingVertical: fontSize(10),
  },
  // NEW STYLES FOR HEADER STATES
    searchActiveHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: fontSize(120),
        backgroundColor: '#fff',
        paddingHorizontal: fontSize(20),
        paddingTop: 10,
    },
    searchInactiveHeader: {
        marginBottom: fontSize(25),
        width: '100%',
        height: fontSize(120),
        justifyContent: 'center',
        backgroundColor: '#fff',
        paddingTop: 10,
    },
    backButton: {
        padding: 5,
    },
    resultCountText: {
        fontSize: fontSize(18),
        fontFamily: fonts.semiBold,
        color: '#000',
        flex: 1, // Allow text to take middle space
        textAlign: 'center',
    },
    searchResultsContainer: {
        width: Dimensions.get('window').width,
        flex: 1,
    },
    topResultsHeader: {
        marginBottom: fontSize(15), 
        paddingLeft: fontSize(20), 
        fontSize: fontSize(15),
        fontFamily: fonts.semiBold,
        color: '#4A4A4A',
    },
    separator: {
        borderBottomWidth: 1, 
        borderColor: '#e0e0e0' , 
        marginHorizontal: 20
    },
    emptyText: {
        color: '#4A4A4A',
        fontSize: fontSize(16),
        fontFamily: fonts.regular,
        textAlign: 'center',
        marginTop: 20,
    },
    gridContainer:{
        paddingBottom: fontSize(30),
    }
});