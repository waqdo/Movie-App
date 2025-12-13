import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const wp = (value: number) => (width * value) / 100;
export const hp = (value: number) => (height * value) / 100;
export const isSmallDevice = width < 360;
export const isLargeDevice = width > 720;
