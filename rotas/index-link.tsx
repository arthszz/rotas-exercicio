import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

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
  back:{
    color: "#fff",
    fontSize: 18,
},
    button: {
        marginTop: 20,
        padding: 10,
        backgroundColor: "#007AFF",
        borderRadius: 5,

    },
});

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/sign-up" asChild>
      <TouchableOpacity activeOpacity={0.6} style={styles.button}>
          <Text style={styles.back}>Ir para Sign Up</Text>
      </TouchableOpacity>
      </Link>
    </View>
  );
}
