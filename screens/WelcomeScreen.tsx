import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ImageBackground } from 'react-native'

export default function () {
    return (
        <ImageBackground source={{ uri: "https://i.postimg.cc/VNxM3p5L/pexels-jibarofoto-229488.jpg" }}
            style={styles.container}>

            <Text style={{ color: "white", fontSize: 30 }}>"WELCOME"</Text>

        </ImageBackground>


    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },

})
