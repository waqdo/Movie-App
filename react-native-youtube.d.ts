declare module 'react-native-youtube' {
  import { Component } from 'react';
  import { ViewStyle } from 'react-native';

  export interface YouTubeProps {
    apiKey?: string;
    videoId?: string;
    play?: boolean;
    loop?: boolean;
    fullscreen?: boolean;
    controls?: 0 | 1 | 2;
    showinfo?: boolean;
    modestbranding?: boolean;
    showFullscreenButton?: boolean;
    rel?: boolean;
    origin?: string;
    onReady?: () => void;
    onChangeState?: (event: string) => void;
    onChangeQuality?: (event: string) => void;
    onChangeFullscreen?: (event: { isFullscreen: boolean }) => void;
    onError?: (event: string) => void;
    style?: ViewStyle;
    onProgress?: (event: { currentTime: number; duration: number }) => void;
  }

  export default class YouTube extends Component<YouTubeProps> {}
}