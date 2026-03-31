import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StyleSheet, Text,  TouchableOpacity,  View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Segunda() {

  return (
    <>
      <View style={styles.container}>
        <View style= {styles.navTop}>
            <TouchableOpacity style ={styles.botaoTop}>
              <Text>Back</Text>
            </TouchableOpacity>

            <TouchableOpacity style ={styles.botaoTop}>
              <Text>Skip</Text>
            </TouchableOpacity>
        </View>

        <View style ={styles.imagem}>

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
  
});