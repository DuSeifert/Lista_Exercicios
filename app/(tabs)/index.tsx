import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function fazerLogin() {
    if (email === 'edu@gmail.com' && senha === '123') {
      router.push('/(tabs)/telaHome'); // 👈 troca de tela
    } else {
      alert('Login inválido');
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.login}>
        <Text style={styles.titulo}>Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        <TouchableOpacity style={styles.botao} onPress={fazerLogin}>
          <Text>Entrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3b3b3b',
  },
  login: {
    width: '80%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    gap: 10,
  },
  titulo: {
    fontSize: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },
  botao: {
    backgroundColor: '#ccc',
    padding: 10,
    alignItems: 'center',
  },
});