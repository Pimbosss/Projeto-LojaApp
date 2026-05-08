import { Image, Pressable, StyleSheet, Text, View } from "react-native"
import { Product } from "../types/products"
import { Link } from "expo-router"


type Props = {
    data: Product
}

export const ProductItem = ({data}: Props) => {
    return(
        <Link href={`/product/${data.id}`} asChild >
            <Pressable style={styles.container} >
                <Image
                    style={styles.img}
                    source={{uri: data.image}}
                />
                <View style={styles.info} >
                   <Text style={styles.tittle}>{data.title}</Text>
                   <Text style={styles.description}>{data.description}</Text>
                   <Text style={styles.price}>R${data.price.toFixed(2)}</Text>
                </View>
            </Pressable>
             
        </Link>
    )
} 

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        marginBottom: 20,
    },
    img: {
        width: 100,
        height: 100,
        borderRadius: 10,
        backgroundColor: "#CCCCCC",
        marginRight: 20,
    },
    info: {
        flex: 1,
        
    },
    tittle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 10,
    },
    description: {
        fontSize: 13,
        color: "#555555",
        marginBottom: 10,
    },
    price: {
        fontSize: 14,
        fontWeight: "bold",
        textAlign: "right",
    }
})