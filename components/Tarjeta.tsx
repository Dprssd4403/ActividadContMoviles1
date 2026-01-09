import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { TouchEventType } from 'react-native-gesture-handler/lib/typescript/TouchEventType';

export default function Tarjeta(props: any) {
    function mensaje(nombre: string, descripcion: string) {

        Alert.alert(nombre, descripcion)
    }


    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => mensaje(props.datos.name, props.datos.description)}

        >


            <Text style={{ textAlign: 'center' }}>{props.datos.name}</Text>
            <View style={styles.file}>
                <Image
                    style={styles.img}
                    source={{ uri: props.datos.image }} />
                <Text style={styles.description}>{props.datos.name}</Text>
            </View>

        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    description: {
        flex: 1,
        margin: 20,
        fontWeight: 'bold'
    },
    file: {
        flexDirection: 'row'
    },
    container: {
        borderWidth: 3,
        borderColor: "#666",
        paddingHorizontal: 20,
        backgroundColor: "#617222ff",
        height: 180,
        margin: 10,
    },
    img: {
        height: 110,
        width: 100,
        resizeMode: 'contain',
        marginEnd: 10
    }
})