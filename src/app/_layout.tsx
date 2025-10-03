import { Slot, Stack, Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Home from "../../rotas/home";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: "100%",
    height: 70,
    backgroundColor: "#ff0000ff",
  },
});

export default function Layout() {
  return (
    <Stack screenOptions={{headerShown: false}}>
 </Stack>
  
  );
}
