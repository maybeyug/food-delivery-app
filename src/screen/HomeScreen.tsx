import {StyleSheet,Dimensions, Text, TextInput, View,Platform} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../theme/color'


const HomeScreen = () => {
    const {width,height} = Dimensions.get('window')

  return (
    <SafeAreaView style={[styles.container,{width,height}]}>
        <View>
            <Text>Testing here...</Text>
        </View>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    
    container:{
        backgroundColor: colors.background,
        // alignItems:"center",
        // paddingTop:200,
        paddingHorizontal:16,
        flex:1, 
    }
})