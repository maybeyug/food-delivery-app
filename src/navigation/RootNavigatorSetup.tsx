import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'

import OnBoardingScreen from '../screen/OnBoardingScreen'
import LoginScreen from '../screen/LoginScreen'

const Stack = createNativeStackNavigator()

export const RootNavigation = ()=>{
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName='OnBoarding' screenOptions={{headerShown:false}}>
                <Stack.Screen name="OnBoarding" component={OnBoardingScreen}  />
                <Stack.Screen name="Login" component={LoginScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}


