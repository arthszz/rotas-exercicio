import {View, Text,StyleSheet,TouchableOpacity} from "react-native";
import {Link} from "expo-router";

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F5FCFF",
        gap: 22,
    },
    text: {
        fontSize: 20,
        fontWeight: "bold",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#333",
    },
    button: {
        marginTop: 20,
        padding: 10,
        backgroundColor: "#007AFF",
        borderRadius: 5,
        
    },
    back:{
        color: "#fff",
        fontSize: 18,
    }
});

export default function SignUp({navigation}: {navigation: any}) {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} >
                <Link style={styles.back} href="/" >Voltar</Link>
            </TouchableOpacity>
        </View>
    );
}