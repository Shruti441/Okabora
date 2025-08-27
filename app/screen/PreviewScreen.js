import React from 'react';
import { View, Image, Button, StyleSheet } from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import { useNavigation } from '@react-navigation/native';

export default function PreviewScreen({ route }) {
  const { photo } = route.params;
  const navigation = useNavigation();

  const savePhoto = async () => {
    await MediaLibrary.requestPermissionsAsync();
    await MediaLibrary.saveToLibraryAsync(photo.uri);

    // Pass image URI back to Dashboard and go back
    navigation.navigate('DashboardScreen', { newPhoto: photo.uri });
  };

  return (
    <View style={{ flex: 1 }}>
      <Image source={{ uri: photo.uri }} style={{ flex: 1 }} resizeMode="contain" />
      <Button title="Save to Gallery" onPress={savePhoto} />
    </View>
  );
}
