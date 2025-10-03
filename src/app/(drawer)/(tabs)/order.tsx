import { Text, View, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fbde77ff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});

export default function Order() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Itens do Pedido</Text>
    </View>
  );
}
