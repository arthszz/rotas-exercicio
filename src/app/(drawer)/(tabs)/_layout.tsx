import { Tabs } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function TabsLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Tabs 
                screenOptions={{
                    headerShown: false,
                    tabBarLabelPosition: "beside-icon",
                    tabBarStyle: {
                        backgroundColor: "#9e7457ff", // Cor do footer
                        borderTopWidth: 0,
                        height: 80,
                        paddingBottom: 8,
                        paddingTop: 8,
                    },
                    tabBarActiveTintColor: "#fff",
                    tabBarInactiveTintColor: "rgba(255,255,255,0.7)",
                    tabBarLabelStyle: {
                        fontSize: 14,
                        fontWeight: "600",
                    },
                }}
            >
                <Tabs.Screen 
                    name="index" 
                    options={{
                        title: "Filmes", 
                        tabBarIcon: ({ color, size }) => (
                            <MaterialIcons name='list' size={24} color={color} />
                        )
                    }}
                />
                <Tabs.Screen 
                    name="order" 
                    options={{
                        title: "seus ingressos", 
                        tabBarIcon: ({ color, size }) => (
                            <MaterialIcons name='shopping-cart' size={24} color={color} />
                        )
                    }}
                />
                <Tabs.Screen 
                    name="product/[id]" 
                    options={{
                        title: "Detalhes do Filme", 
                        tabBarButton: () => null
                    }}
                />
            </Tabs>
        </GestureHandlerRootView>
    );
}