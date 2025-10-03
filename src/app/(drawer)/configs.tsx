import {View,Text,StyleSheet,TouchableOpacity,Alert} from 'react-native';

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
        color: "#ffffffff",
    },});

export default function Configs(){
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Configurações</Text>
        </View>
    )
}