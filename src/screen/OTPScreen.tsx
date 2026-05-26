import { KeyboardAvoidingView, Pressable, StyleSheet,Dimensions, Text, TextInput, View,Platform} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { colors } from '../theme/color'
import { fonts } from '../theme/fonts'
import { useNavigation } from '@react-navigation/native'

const OTPScreen = ({route}:any) => {
    const {width,height} = Dimensions.get('window')
    const [otp, setOtp] = React.useState(["","","","",""])
    const [focusIndex, setFocusIndex] = React.useState<number|undefined>(undefined)

    const inputRefs = React.useRef<TextInput[]>([])
    const {phoneNumber} = route.params?.user
    const navigation = useNavigation<any>()

    function handleChange(value:string,index:number){
        const newValue = [...otp]
        newValue[index] = value
        setOtp(newValue);

        //Uhm! Changing the input box
        if(value && index <= otp.length-1){
            inputRefs.current[index+1]?.focus()
        }
    }

    function handleBackspace(e:any,index:number){
        if(e.nativeEvent.key === "Backspace" 
            && index>0){
            const newValue = [...otp]
            newValue[index]=""
            setOtp(newValue)
            inputRefs.current[index-1]?.focus()
        }
    }
    // function handleBackspace(e:any,index:number){
    //     if(e.nativeEvent.key === "Backspace" 
    //         && otp[index]=== "" && index>0){
    //         const newValue = [...otp]
    //         newValue[index-1]=""
    //         setOtp(newValue)
    //         inputRefs.current[index-1]?.focus()
    //     }
    // }

  return (
    <SafeAreaView style={[styles.container,{width,height}]}>
        <KeyboardAvoidingView  behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}
        enabled={false}
        >
            <View style={{height:"70%",justifyContent:"flex-end", paddingBottom:80}}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Just sent an OTP to </Text>
                    <Text style={[styles.title,{color:colors.darkText,fontFamily:fonts.soraSemiBold}]}>{phoneNumber}
                        {/* <Ionicons name="pencil" size={16} color={colors.primary} /> */}
                    </Text>
                </View>
                <View style={styles.inputContainer}>
                    {otp.map((item,index) => {
                      return(
                          <TextInput
                              key={index} 
                              ref={(ref) => {
                                    if (ref) inputRefs.current[index] = ref
                                }}
                              placeholder='0'
                              keyboardType="number-pad"
                              maxLength={1}
                              value={item}
                              onChangeText={(item)=>handleChange(item,index)}
                              onKeyPress={(e)=>handleBackspace(e,index)}
                              onFocus={()=>setFocusIndex(index)}
                              placeholderTextColor={colors.secondary}
                              style={[styles.inputText,(index===focusIndex)? {borderColor:colors.primary} :""]}
                              
                              
                          />
                      )  
                    })}
                </View>
                
                <View >
                    <Pressable style={styles.btnContainer}
                    onPress={()=>navigation.navigate("Home")}
                    >
                        <Text style={styles.btnText}>Submit OTP</Text>
                        <Ionicons name="arrow-forward" size={16} color={colors.white} />
                    </Pressable>
                </View>
        </View>

        </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default OTPScreen

const styles = StyleSheet.create({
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
        paddingVertical:20,
        borderWidth:1,
        borderRadius:14,
        borderColor: "#d9d9d9",
        fontFamily:"InriaSerif_700Bold",
        fontSize:22,
        paddingHorizontal:24
    },
    inputContainer:{
        marginBottom:10,
        flexDirection:"row",
        gap:6,
        justifyContent:"center"
    },
    title:{
        fontFamily:"InriaSerif_700Bold",
        fontSize:20,
        color:colors.lightText,
        marginBottom:6
    },
    titleContainer:{
        marginBottom:12,
        flexDirection:"column",
        gap:4
    },
    container:{
        backgroundColor: colors.background,
        // alignItems:"center",
        // paddingTop:200,
        paddingHorizontal:16,
        flex:1, 
    }
})