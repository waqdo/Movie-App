import React from 'react';
import { View, Image, Text } from 'react-native';
import { fontSize } from './../utils/Theme';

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
        width: fontSize(120),              // wider to fit text
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: fontSize(20),
      }}
    >
      {/* Icon Container */}
      <View
        style={{
          width: fontSize(25),
          height: fontSize(25),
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
            width: size - 10,
            height: size - 10,
            tintColor: focused ? '#FFFFFF' : '#8E8E8E',
          }}
        />
      </View>

      {/* Label */}
      <Text
        style={{
          marginTop: fontSize(2),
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
