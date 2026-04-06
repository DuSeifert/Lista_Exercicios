import React from "react";

import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Primeira() {
  return (
    <>
      <View style={styles.container}>
        {/*<View style={styles.navTop}>
          <TouchableOpacity style={styles.botaoTop}>
            <Text>Skip</Text>
          </TouchableOpacity>
        </View>
        */}
        <View style={styles.imagem}>
          <Image source={require('./assets/image.png')} />
        </View>

        <View style ={styles.paragrafo}>

        </View>

        <View style ={styles.dots}>

        </View>

        <View style ={styles.navBottom}>
            <TouchableOpacity style ={styles.botaoBottom}>
                <Text>Back</Text>
            </TouchableOpacity>

            <TouchableOpacity style ={styles.botaoBottom}>
                <Text>Next</Text>
            </TouchableOpacity>
        </View>

      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
  },
  navTop: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    backgroundColor: "white",
    padding: 10
  },
  botaoTop: {
    borderWidth: 1,
    borderColor: "red",
    padding: 10,
    alignItems: 'center',
    justifyContent:'center',
    backgroundColor: "red"
  },
  imagem: {
    flex: 3,
    justifyContent: "center",
  },
  paragrafo: {
    flex: 2,
  },
});
