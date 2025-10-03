import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link, Redirect } from "expo-router";
import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5FCFF",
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
    backgroundColor: "#000000",
    borderRadius: 5,
  },
  param: {
    fontSize: 22,
    marginTop: "10%",
  },
});

export default function Home() {
  const { id, name } = useLocalSearchParams();

  if (!id) {
    return <Redirect href={"/"}></Redirect>
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Bem vindo {name}, aqui está seu ID:{id}
      </Text>
    </View>
  );
}
