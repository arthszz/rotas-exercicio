import { Slot, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

const styles = StyleSheet.create({
    container:{
        flex:1
    },
    header:{
        width:"100%",
        height:70,
        backgroundColor:"#060000000"
        
    }
})

export default function Layout(){
    return(
        <Stack screenOptions={{}}>
            <Stack.Screen
            name="index"
            options={{title:"Entrar", headerShown:false}}
        />
        <Stack.Screen
        name="SignUp"
        options={{title:"Criar Conta"}}
        />
        </Stack>
        
    )
}