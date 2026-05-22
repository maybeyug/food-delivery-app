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
import LoginScreen from './src/screen/LoginScreen'

import { RootNavigation } from './src/navigation/RootNavigatorSetup'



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
  return <RootNavigation />
}

