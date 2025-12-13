
import React, {FC} from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { navigationRef } from './NavigationUtil';
import MainNavigator from './MainNavigator';
import MovieDetails from '../screens/movieDetail';


const Stack = createNativeStackNavigator()

const Navigation: FC = () => {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator screenOptions={{
                headerShown: false
            }}
                initialRouteName='MainNavigator'
            >
                <Stack.Screen name='MainNavigator' component={MainNavigator} />
                <Stack.Screen name='MoviesDetails' component={MovieDetails} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default Navigation