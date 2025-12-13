import React from 'react';
import { View, Image, Text } from 'react-native';

interface Props {
  focused: boolean;
  source: any;
  size: number;
  label: string;
}

const TabIcon = ({ focused, source, size, label }: Props) => {
  return (
    <View
      style={{
        width: 80,                 // wider to fit text
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 27,
      }}
    >
      {/* Icon Container */}
      <View
        style={{
          width: 25,
          height: 25,
          borderRadius: 21,
          backgroundColor: focused ? '#2A2A2A' : 'transparent',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Image
          source={source}
          resizeMode="contain"
          style={{
            width: size - 6,
            height: size - 6,
            tintColor: focused ? '#FFFFFF' : '#8E8E8E',
          }}
        />
      </View>

      {/* Label */}
      <Text
        style={{
          marginTop: 4,
          fontSize: 11,
          color: focused ? '#FFFFFF' : '#8E8E8E',
        }}
      >
        {label}
      </Text>
    </View>
  );
};

export default TabIcon;
