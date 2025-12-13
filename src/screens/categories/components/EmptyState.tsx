// EmptyState.jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { fonts, fontSize } from "../../../utils/Theme";

export const EmptyState = ({ 
  title = "No results found", 
  subtitle = "Try searching with different keywords",
  icon = "search-outline"
}) => {
  return (
    <View style={styles.container}>
      <Icon 
        name={icon} 
        size={fontSize(48)} 
        color="#C7C7CC" 
        style={styles.icon}
      />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: fontSize(190),
    paddingHorizontal: fontSize(40),
  },
  icon: {
    marginBottom: fontSize(16),
  },
  title: {
    fontSize: fontSize(18),
    fontFamily: fonts.regular,
    color: '#1C1C1E',
    marginBottom: fontSize(8),
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fontSize(14),
    fontFamily: fonts.regular,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: fontSize(20),
  },
});
