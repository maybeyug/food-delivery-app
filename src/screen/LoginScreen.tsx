import { KeyboardAvoidingView, Pressable, StyleSheet,Dimensions, Text, TextInput, View,Platform} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import { colors } from '../theme/color'
import { formatPhoneNumber } from '../utility/formatPhoneNumber'


const LoginScreen = () => {
    const [phoneNumber,setPhoneNumber] = React.useState("")
    const [error,setError] = React.useState(false)
    const {width,height} = Dimensions.get('window')
    const navigation = useNavigation<any>()

    function handlePress(){
        if(phoneNumber.length !== 12){
           setError(true)
        }else{
            navigation.navigate('OtpScreen',{user:{
                phoneNumber
            }})
        }
    }
    function handleOnChange(value:string){
        setError(false)
        setPhoneNumber(formatPhoneNumber(value))
    }

  return (
    <SafeAreaView style={[styles.container,{width,height}]}>
        <KeyboardAvoidingView  behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
            <View style={{height:"70%",justifyContent:"flex-end", paddingBottom:80}}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>A relationship always starts with</Text>
                    <Text style={[styles.title,{color:colors.darkText}]}>
                        phone number
                    </Text>
                </View>
                <View style={styles.inputContainer}>
                        <TextInput 
                            placeholder='000-000-0000'
                            keyboardType="number-pad"
                            maxLength={12}
                            value={phoneNumber}
                            onChangeText={(value)=>{handleOnChange(value)}

                            }
                            placeholderTextColor={colors.lightText}
                            style={styles.inputText}
                        />
                        {error && (<View style={{paddingTop:4,alignItems:'center'}}>
                            <Text style={{color:'red',fontSize:14,fontWeight:600 }}>
                                Phone number must have 10 digit!
                            </Text>
                        </View>)}
                </View>
                
                <View >
                    <Pressable style={styles.btnContainer}
                    onPress={handlePress}
                    >
                        <Text style={styles.btnText}>Send OTP</Text>
                        <Ionicons name="arrow-forward" size={16} color={colors.white} />
                    </Pressable>
                </View>
        </View>

            <View style={styles.unpopularOpinion}>
                <Text style={styles.uoHeading}>Unpopular Opinion</Text>
                <Text style={styles.uoText}>{`"Sharing food" and "taking one bite" \n means completely different things`}</Text>
            </View>

        </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    uoText:{
        fontFamily:"InriaSerif_400Regular",
        fontSize:16,
        color:colors.darkText,
        lineHeight:20
    },
    uoHeading:{
        fontFamily:"Sora_600SemiBold",
        fontSize:20,
        color:colors.lightText,
        marginBottom:8
    },
    unpopularOpinion:{
        height:"30%",
        alignItems:"center",
        justifyContent:"flex-end",
        paddingBottom:30
    },
    btnText:{
        fontFamily:"InriaSerif_700Bold",
        fontSize:18,
        color:colors.white
    },
    btnContainer:{
        marginTop:36,
        paddingVertical:14,
        backgroundColor:colors.primary,
        borderRadius:12,
        flexDirection:"row",
        gap:12,
        alignItems:"center",
        justifyContent:"center"
    },
    followedText:{
        fontFamily:"InriaSerif_400Regular",
        fontSize:15,
        color:colors.darkText
    },
    inputText:{
        paddingVertical:18,
        paddingLeft:20,
        borderWidth:1,
        borderRadius:14,
        borderColor: "#d9d9d9",
        fontFamily:"InriaSerif_700Bold",
        fontSize:22
    },
    inputContainer:{
        marginBottom:10
    },
    title:{
        fontFamily:"InriaSerif_700Bold",
        fontSize:18,
        color:colors.lightText,
        marginBottom:6
    },
    titleContainer:{
        marginBottom:12,
    },
    container:{
        backgroundColor: colors.background,
        // alignItems:"center",
        // paddingTop:200,
        paddingHorizontal:16,
        flex:1,
        
    }
})