import { ImageBackground } from "expo-image";
import { FlatList, Alert, Platform, Button, Text, View, Image, StyleSheet, ScrollView, TextInput } from "react-native";
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

function showAlert(message) {
  if (Platform.OS === 'web') {
    window.alert(message);
  } else {
    Alert.alert(message);
  }
}

const DATA = [
  {
    id: '1',
    image: require('../assets/images/Perlica_Splash_Art.png'),
    name: 'Perlica'
  },
  {
    id: '2',
    image: require('../assets/images/Chen_Qianyu_Splash_Art.png'),
    name: 'Chen Qianyu'
  },
  {
    id: '3',
    image: require('../assets/images/Pogranichnik_Splash_Art.png'),
    name: 'Pogranichnik'
  }
];


const Item = ({ image, name }) => (
  <View style={{ alignItems: 'center', marginBottom: 20 }}>
    <Image source={image} style={styles.imageContain} />
    <Text style={styles.textStyle}>{name}</Text>
  </View>
);


export default function Index() {
  return (

    <SafeAreaProvider>
      <SafeAreaView style={[styles.viewContain]}>
        <FlatList
          data={DATA}
          renderItem={({ item }) => (
            <Item image={item.image} name={item.name} />
          )}
          keyExtractor={(item) => item.id}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create(
  {
    imageContain: {
      width: 300,
      height: 300,
      resizeMode: 'contain',
    }, 
    viewContain: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center", 
      padding: 20
    }, 
    inputContain: {
      flex: 1,
      justifyContent: "flex-end",
      alignItems: "center",
      padding: 20
    },
    input: {
      height: 40, // Required for proper display on Android
      borderColor: 'white',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 10,
      fontSize: 16, // Font size for the input text
      textAlign: "center", 
      color: 'white',
      backgroundColor: 'grey'
    }, 
    textStyle: {
      fontWeight: 'bold'
    }
  }
);
