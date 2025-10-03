import { router } from "expo-router";
import { Text, View, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, // importante para ScrollView
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fbde77ff",
    paddingVertical: 20, // dá espaço para rolar
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 20,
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
  image: {
     width: 275,
    height: 350,
    
   borderColor:'#000',
   borderWidth:1,
   marginBottom:15,
    
  },
 image2: {
    width: 275,
    height: 350,
    
 borderColor:'#000',
   borderWidth:1,
   marginBottom:15,


marginTop:20,
    
  },
  text: {
    fontSize: 22,
    marginTop: 3,
    color: "#ffffffff",
  },
 card: {
    width: 320,
    backgroundColor: "#9e7457ff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 50,
    alignItems: "center",

  },
});

export default function Produtos() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
<View>
      <Text style={styles.title}>Lista de Filmes</Text>
</View>
<View style={styles.card}>
    <Image
        source={{
            uri: "https://p2.trrsf.com/image/fget/cf/1200/1600/middle/images.terra.com/2024/12/16/948745385-superman.jpg",
        }}

        style={styles.image}
        resizeMode="cover"
    />
 <Text style={styles.text}>Superman</Text>

      <TouchableOpacity
        onPress={() => router.navigate("/product/1")}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.back}>Detalhes do Filme</Text>
      </TouchableOpacity>
</View>

     
<View/>
 <View style={styles.card}>
<Image
        source={{
          uri: "https://a.storyblok.com/f/178900/1064x1504/98852e9fd8/demon-slayer-kimetsu-no-yaiba-infinity-castle-new-visual-jp.png/m/filters:quality(95)format(webp)",
        }}
        style={styles.image2}
        resizeMode="cover"
      />

      <Text style={styles.text}>Demon Slayer</Text>

      <TouchableOpacity
        onPress={() => router.navigate("/product/2")}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.back}>Detalhes do Filme</Text>
      </TouchableOpacity>
</View>
 <View style={styles.card}>
<Image
        source={{
          uri: "https://cdn.cineart.com.br/vibezz_710909573.jpg",
        }}
        style={styles.image2}
        resizeMode="cover"
      />

      <Text style={styles.text}>Avatar</Text>

      <TouchableOpacity
        onPress={() => router.navigate("/product/3")}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.back}>Detalhes do Filme</Text>
      </TouchableOpacity>
</View>
 <View style={styles.card}>
<Image
        source={{
          uri: "https://ingresso-a.akamaihd.net/prd/img/movie/quarteto-fantastico-primeiros-passos/d280c63a-4691-47a7-9051-b5e8e6cda1a6.webp",
        }}
        style={styles.image2}
        resizeMode="cover"
      />

      <Text style={styles.text}>Quarteto Fantástico</Text>

      <TouchableOpacity
        onPress={() => router.navigate("/product/4")}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.back}>Detalhes do Filme</Text>
      </TouchableOpacity>
</View>
<View>
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.back}>Voltar</Text>
      </TouchableOpacity>
</View>
  
    </ScrollView>
  );
}
