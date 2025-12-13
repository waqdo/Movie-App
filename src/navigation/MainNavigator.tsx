import { Platform } from 'react-native';
import React, { FC } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Categories from '../screens/categories';
import TabIcon from './TabIcon';
import Watch from '../screens/moviesList';
import DashBoard from '../screens/dashboard';
import More from '../screens/more';

const Tab = createBottomTabNavigator();

const MainNavigator: FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,

        tabBarStyle: {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: Platform.OS === 'ios' ? 25 : 0,
          height: 80,

          backgroundColor: '#1F1F1F',
       borderRadius: 25,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.25,
          shadowRadius: 10,
        },

        // ⭐ THIS IS THE MOST IMPORTANT PART
        tabBarItemStyle: {
          flex:1,
          justifyContent: 'center',
          alignItems: 'center',
        },

        tabBarIconStyle: {
          flex:1,
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}
      initialRouteName='Watch'
    >
      <Tab.Screen
        name="Dashboard"
        component={DashBoard}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <TabIcon
              focused={focused}
              source={require('../assets/icons/dashBoard.png')}
              size={size}
              label='Dashboard'
            />
          ),
        }}
      />

      <Tab.Screen
        name="Watch"
        component={Watch}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <TabIcon
              focused={focused}
              source={require('../assets/icons/watch.png')}
              size={size}
              label='Watch'
            />
          ),
        }}
      />

      <Tab.Screen
        name="MediaLibrary"
        component={Categories}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <TabIcon
              focused={focused}
              source={require('../assets/icons/library.png')}
              size={size}
              label='Media Library'
            />
          ),
        }}
      />

      <Tab.Screen
        name="More"
        component={More}
        options={{
          tabBarIcon: ({ focused, size }) => (
            <TabIcon
              focused={focused}
              source={require('../assets/icons/more.png')}
              size={size}
              label='More'
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
