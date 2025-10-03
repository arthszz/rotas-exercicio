import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Link } from "expo-router";
import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#9e7457ff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  back: {
    color: "#fff",
    fontSize: 18,
  },
  button: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#ff9f9fff",
    borderRadius: 5,
  },
  param: {
    fontSize: 22,
    marginTop: "10%",
  },
 image: {
    width: 300,
    height: 300,
    marginBottom: 15, // espaço entre a imagem e os botões
    borderRadius: 20, // opcional, arredonda cantos
  },
image2: {
    width: 300,
    height: 300,
    marginBottom: 15, // espaço entre a imagem e os botões
    borderRadius: 20, // opcional, arredonda cantos
  },
});

export default function Index() {
  function SignPage() {
    //router.navigate('/sign-up')
    router.navigate('/sing-up');
  }


  return (
    <View style={styles.container}>
<Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/169/169855.png'}} // link da imagem
        style={styles.image}
        resizeMode="contain" // cover | contain | stretch | center
      />
      <TouchableOpacity
        onPress={() => router.navigate('/(drawer)/(tabs)')}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.back}>Entrar</Text>
      </TouchableOpacity>
        <Image
        source={{ uri: 'https://i.pinimg.com/originals/87/a1/11/87a111c7a62a41c7a3c13a2790b3ebee.png'}} // link da imagem
        style={styles.image2}
        resizeMode="contain" // cover | contain | stretch | center
      />

    </View>
  );
}

