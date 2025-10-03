import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MaterialIcons } from "@expo/vector-icons";
import { View, Text } from "react-native";

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer 
        screenOptions={{
          title: "Meu App",
          headerStyle: {
            backgroundColor: "#9e7457ff",
            elevation: 0, // Remove sombra no Android
            shadowOpacity: 0, // Remove sombra no iOS
            borderBottomWidth: 1,
            borderBottomColor: "#8a664c",
          },
          headerTintColor: "#ffffffff",
          headerTitleStyle: {
            fontWeight: "700",
            fontSize: 20,
            letterSpacing: 0.5,
          },
          headerTitleAlign: "center",
          drawerStyle: {
            backgroundColor: "#f8f9fa",
            width: 280,
          },
          drawerLabelStyle: {
            fontSize: 16,
            fontWeight: "500",
            marginLeft: -16,
          },
          drawerActiveBackgroundColor: "#9e7457ff",
          drawerActiveTintColor: "#fff",
          drawerInactiveTintColor: "#333",
        }}
      >
        <Drawer.Screen 
          name="(tabs)" 
          options={{ 
            drawerLabel: "Início", 
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name='home' size={size} color={color} />
            ),
            title: "Página Inicial",
          }} 
        />
        
        <Drawer.Screen 
          name="configs" 
          options={{ 
            drawerLabel: "Configurações", 
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name='settings' size={size} color={color} />
            ),
            title: "Configurações",
          }} 
        />

        {/* Adicionando mais itens para ficar mais completo */}
        <Drawer.Screen 
          name="profile" 
          options={{ 
            drawerLabel: "Meu Perfil", 
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name='person' size={size} color={color} />
            ),
            title: "Meu Perfil",
          }} 
        />

        <Drawer.Screen 
          name="favorites" 
          options={{ 
            drawerLabel: "Favoritos", 
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name='favorite' size={size} color={color} />
            ),
            title: "Meus Favoritos",
          }} 
        />

        <Drawer.Screen 
          name="help" 
          options={{ 
            drawerLabel: "Ajuda", 
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name='help' size={size} color={color} />
            ),
            title: "Central de Ajuda",
          }} 
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}