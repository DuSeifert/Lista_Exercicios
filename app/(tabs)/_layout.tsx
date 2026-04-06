import { Tabs } from 'expo-router';
import React, { useState } from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';

export default function TabLayout() {

  const [telaAtual, setTelaAtual] = useState ('login')

  const [texto, setTexto] = useState('')
  const [senha, setSenha] = useState('')


  function login(email, senha, telaDestino){
    if (telaAtual == 'login'){
      if (email == 'edu@gmail.com' && senha == '123') {
          setTelaAtual(telaDestino)
      }
      
    }


      
  }

  function TelaLogin(){
    return(
    <View style={styles.container} >
          <View style={styles.spacer}></View>

          <View style={styles.login}>
            <View>
              <Text style={styles.texto}>Login</Text>
            </View>
            

            <TextInput
              style={styles.input} placeholder='Email@gmail.com' value={texto} onChangeText={setTexto}
            />

            <TextInput
              style={styles.input} placeholder='Senha' value={senha} onChangeText={setSenha} secureTextEntry={true}
            />

            <TouchableOpacity style={styles.botao} onPress={() => login(texto, senha, 'home')}>
              Entrar
            </TouchableOpacity>
          </View>


          <View style={styles.spacer}></View>
        </View>
    )
  }

  function TelaHome(){
    return(
    <View style={{backgroundColor:'white'}}>
      <Text> bem vindo</Text>
    </View>
    )
  }

  return (
    <>
      
      <SafeAreaView style={{flex:1}}>

        {
          telaAtual == 'login' ?
            <TelaLogin />
            :
            <TelaHome />
        }

        


        

      </SafeAreaView>



    </>
  );
}

const styles = StyleSheet.create({
  spacer:{
    flex:1,
    padding:50
  },
  container:{
    backgroundColor:"#3b3b3b",
    height:500,
    justifyContent: 'center',
    alignItems: 'center'

  },
  texto:{
    flex:2,
    justifyContent:'center',
    alignItems:'center',
    padding:10,
    borderWidth:1

  },  
  login:{
    flex:5,
    flexDirection:'column',
    justifyContent:'space-evenly',
    backgroundColor:'white',    
    padding:50,
    alignItems: 'center',
    borderWidth:5,
    width: '80%'
  },
  input:{
    flex:1,
    padding:10,
    backgroundColor:'#d1d1d1',
    
    borderWidth:1,
    borderRadius: 5,
    color: '#878787'
  },
  botao:{
    flex: 2,
    borderWidth:1
  }
});