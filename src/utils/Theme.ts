import { Dimensions } from 'react-native';
import DeviceInfo from 'react-native-device-info';

const isTablet: boolean = DeviceInfo.isTablet();

export interface FontStyles {
  light: string;
  italic: string;
  lightItalic: string;
  regular: string;
  semiBold: string;
  semiBoldItalic: string;
  bold: string;
  extraLight: string;
  extraLightItalic: string;
  extraBold: string;
  extraBoldItalic: string;
  black: string;
  blackItalic: string;
}

export interface ColorPalette {
  inactive: string;
  active: string;
  white: string;
  black: string;
  green: string;
  drawerItemColor: string;
  tabBg: string;
  geners1: string;
  geners2: string;
  geners3: string;
  geners4: string;
}


export const fonts: FontStyles = {
  light: 'Poppins-Light',
  italic: 'Poppins-Italic',
  regular: 'Poppins-Regular',
  semiBold: 'Poppins-SemiBold',
  semiBoldItalic: 'Poppins-SemiBoldItalic',
  bold: 'Poppins-Bold',
  
  // New keys from uploaded files
  lightItalic: 'Poppins-LightItalic',
  extraLight: 'Poppins-ExtraLight',
  extraLightItalic: 'Poppins-ExtraLightItalic',
  extraBold: 'Poppins-ExtraBold',
  extraBoldItalic: 'Poppins-ExtraBoldItalic',
  black: 'Poppins-Black',
  blackItalic: 'Poppins-BlackItalic',
};

export const colors: ColorPalette = {
  inactive: '#827D88',
  active: '#F6F6FA',
  white: '#fff',
  black: '#000',
  green: '#16A00A',
  drawerItemColor: '#7DA1B4',
  tabBg: '#1F1F1F',
  geners1: '#15D2BC',
  geners2: '#E26CA5',
  geners3: '#564CA3',
  geners4: '#CD9D0F',
};

export const fontSize = (size: number): number => {
  const { width, height } = Dimensions.get('window');
  return isTablet && width > 650
    ? size * 1.5
    : height < 650
    ? size * 0.7
    : size;
};
