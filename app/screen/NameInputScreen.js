import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
export default function NameInputScreen() {
  const [name, setName] = useState('');
   const router = useRouter();
   

  const handleNext = () => {
    console.log("Name submitted:", name);
    router.push('/screen/ProfileDetailsScreen'); // ← Move this here
  };
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/images/group_480.png')} style={styles.image} />
      <Text style={styles.title}>What should we call you?</Text>
      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity style={styles.button} onPress={() => router.push('/screen/ProfileDetailsScreen')}>
        <Text style={styles.buttonText}>Let's Get To Know You</Text>
      </TouchableOpacity>
      <Text style={styles.footer}>Your safety is our priority</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#38b39f',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 30,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 20,
    color: '#000',
  },
  label: {
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginBottom: 4,
    fontWeight: '600',
    color: '#000',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    width: '100%',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#333',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  footer: {
    fontSize: 12,
    color: '#000',
  },
});
