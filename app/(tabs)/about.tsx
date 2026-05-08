import { StyleSheet, Text, View, Image,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";


export default function Screen() {
    

    return(
        <View style={styles.container}>

            <Image style={styles.img}
                source={require('../../assets/Eu.png')}
            />

           <Text style={styles.h1} >
                Nome: Heitor Mariottini
           </Text>
           <Text style={styles.h1} >
                Idade: 18 anos
           </Text>
           <Text style={styles.h1} >
                E-mail: heitormariottini12@gmail.com
           </Text>
           <Text style={styles.info} >
                Primeiro projeto utilizando o Expo Router e react-native, estou gostando muito de aprender sobre desenvolvimento mobile e espero criar muitos projetos legais utilizando essa tecnologia!
           </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    h1: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    img: {
        width: 200,
        height: 400,
        borderRadius: 100,
        marginBottom: 20,
    },
    info: {
        fontSize: 16,
        marginTop: 20,
        paddingHorizontal: 20,
        textAlign: "center",
    }

})