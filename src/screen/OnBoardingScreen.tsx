import { 
    FlatList, 
    Image, 
    Pressable, 
    StatusBar, 
    StyleSheet, 
    Text, 
    View,
    Dimensions 
} from 'react-native'

import * as React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'

import { colors } from '../theme/color'



const onBoardingContent = [
    {
        id: '1',
        text:{
            first: `Your fridge said "good luck"`,
            punchLine: `So... here we are`,
        },
        primaryBtn: "Okay! Next",
        secondaryBtn: "Login page plz?",
        imgUrl: require("../../assets/image/onBoarding/1.png")
    },
    {
        id: '2',
        text:{
            first: `Food arrives faster than`,
            punchLine: `your situationship replies`,
        },
        primaryBtn: "Uhmm! OK?",
        secondaryBtn: "Show me login!!",
        imgUrl: require("../../assets/image/onBoarding/2.png")
    },
    {
        id: '3',
        text:{
            first: `We deliver meals`,
            punchLine: `Hotter than your Ex!`,
        },
        primaryBtn: "Bruh show me login",
        secondaryBtn: "",
        imgUrl: require("../../assets/image/onBoarding/3.png")
    },
]


const OnBoardingScreen = () => {
    const [currentIndex, setCurrentIndex] = React.useState(0)
    const {width} = Dimensions.get('window')
    const flatListRef = React.useRef<FlatList>(null)
    const navigation = useNavigation<any>()

    // console.log(width)

  return (
   <SafeAreaView style={styles.container} edges={["top"]}>
   
    <StatusBar barStyle={'dark-content'} />
        <FlatList 
        ref={flatListRef}
        horizontal
        decelerationRate="fast"
        bounces={false}
        scrollEventThrottle={16}
        data={onBoardingContent}
        keyExtractor={(item => item.id)}
        // contentContainerStyle={{paddingHorizontal:16}}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
                    const index = Math.round(
                        event.nativeEvent.contentOffset.x / width
                    )

                     setCurrentIndex(index)
                     }}

        renderItem={({item}) => <View style={{width,paddingHorizontal:16}}>
            <View>
                <Image source={item.imgUrl}
                style={{
                    marginTop: 32,
                    height: 496,
                    width:361,
                    borderRadius:16

                }}
                />
            </View>
            <View style={styles.pagination}>
                {onBoardingContent.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            currentIndex === index && styles.activeDot
                        ]}
                    />
                ))}
            </View>
            <View>
                <View style={styles.content}>
                    <Text style={{fontFamily:'InriaSerif_700Bold',fontSize:18}}>{item.text.first}</Text>
                    <Text style={{fontFamily:'Sora_700Bold',fontSize:22}}>{item.text.punchLine}</Text>
                </View>
                <View style={styles.btnContainer}>
                    { 
                    item.secondaryBtn ? 
                        <>
                            <Pressable 
                                style={styles.secBtn}
                                 onPress={()=>navigation.navigate('Login')}
                            >
                            <Text style={styles.secBtnText}>{item.secondaryBtn}</Text>
                        </Pressable>
                    
                    <Pressable 
                    style={styles.primaryBtn}
                    onPress={() => {
                            flatListRef.current?.scrollToIndex({
                                index: currentIndex + 1
                            })
                            }}
                    >
                        <Text style={styles.primaryBtnText}>
                            {item.primaryBtn}
                        </Text>
                        <Ionicons name="arrow-forward" size={18} color={colors.white} />
                    </Pressable>
                        </> : 
                        <>                        
                            <Pressable 
                                style={styles.primaryBtnAlternative}
                                onPress={()=>navigation.navigate('Login')}
                            >
                                <Text style={styles.primaryBtnText}>
                                    {item.primaryBtn}
                                </Text>
                                <Ionicons name="arrow-forward" size={18} color={colors.white} />
                        </Pressable>
                        </>
                }
                </View>
            </View>
        </View>}



        />
   </SafeAreaView>
  )
}

export default OnBoardingScreen

const styles = StyleSheet.create({
    // content:{},
    
    primaryBtnText:{
        fontFamily:'InriaSerif_700Bold',
        fontSize:18,
        color:colors.white
    },
    primaryBtnAlternative:{
        flex:1,
        paddingVertical:14,
        backgroundColor:colors.primary, 
        borderRadius:12,
        alignItems:'center',
        flexDirection:"row",
        justifyContent:'center'
        
    },
    primaryBtn:{
        paddingVertical:14,
        paddingHorizontal:32,
        backgroundColor:colors.primary, 
        borderRadius:12,
        alignItems:'center',
        flexDirection:"row",
        gap:6
        
    },
    secBtnText:{
        fontFamily: 'InriaSerif_400Regular',
        fontSize:16,
        color: colors.lightText,
    },
    secBtn:{
        paddingVertical:14,
        paddingRight: 40,
    },
    btnContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        marginTop:24
    },
    content:{
        marginVertical: 20,
        gap:10,
        alignItems:'center'
    },
    container:{
        flex:1,
        backgroundColor: colors.background,
    },
    pagination: {
   flexDirection: 'row',
   justifyContent: 'center',
   alignItems: 'center',
   marginTop: 20,
   gap: 8,
},

dot: {
   width: 10,
   height: 10,
   borderRadius: 999,
   backgroundColor: '#D9D9D9',
},

activeDot: {
   width: 24,
   backgroundColor: colors.primary,
},
})

