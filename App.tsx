import { StyleSheet, Text, View } from 'react-native';
import OnBoardingScreen from './src/screen/OnBoardingScreen';
import { useFonts } from 'expo-font'

import {
  Sora_400Regular,
  Sora_600SemiBold,
  Sora_700Bold
} from '@expo-google-fonts/sora'

import {
  InriaSerif_400Regular,
  InriaSerif_700Bold,
} from '@expo-google-fonts/inria-serif'
import LoginScreen from './src/screen/LoginScreen';


export default function App() {
   const [fontsLoaded] = useFonts({
    Sora_400Regular,
    Sora_600SemiBold,
    Sora_700Bold,
    InriaSerif_400Regular,
    InriaSerif_700Bold,
  })

  if (!fontsLoaded) {
    return null
  }
  return (
    <>
    {/* <OnBoardingScreen /> */}
    <LoginScreen />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
