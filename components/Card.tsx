import { Image, StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "react-native-gesture-handler";

export default function Card (props : any) {
    console.log(props.info.age);

    return(
        <TouchableOpacity style={styles.container}>
            <Text>{props.info.name.first} {props.info.name.last}</Text>
            <Image style={styles.img} source={{ uri: props.info.images.main}}/>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#eb7676ff",
        height:150,
        margin: 5
    },
    img:{
        width:120,
        height:120,
        resizeMode: 'contain'
    }
})