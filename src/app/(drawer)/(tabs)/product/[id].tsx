import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

// Definindo o tipo para os filmes
type Filme = {
    titulo: string;
    imagem: string;
    descricao: string;
    duracao: string; // Ex: "2h 32m"
    classificacaoIndicativa: string;
};

export default function ProductDetail() {
    const params = useLocalSearchParams();
    const id = params.id as string | undefined;
    // Objeto com filmes tipado (mantido como estava)
    const filmes: Record<string, Filme> = {
        "1": {
          titulo: "Superman",
          imagem: "https://ingresso-a.akamaihd.net/b2b/production/uploads/article/image/3421/1d7e8c091a53f546603f4042d775c8ea.jpg",
          descricao: "Um herói que defende a verdade e a justiça.",
          duracao: "2h 32m", 
          classificacaoIndicativa: "Livre", 
        },
        "2": {
          titulo: "Demon Slayer",
          imagem: "https://www.einerd.com/wp-content/uploads/2025/09/Captura-de-tela-2025-09-05-105213.jpg",
          descricao: "Um jovem em busca de uma cura para sua irmã.",
          duracao: "1h 57m", 
          classificacaoIndicativa: "+16", 
        },
        "3": {
          titulo: "Avatar",
          imagem: "https://jpimg.com.br/uploads/2019/05/MV5BMTUxMDI1MDI5MV5BMl5BanBnXkFtZTcwOTY3MTUzNA@@._V1_.jpg",
          descricao: "Uma aventura épica em um planeta distante chamado Pandora.",
          duracao: "2h 42m", 
          classificacaoIndicativa: "+12", 
        },
        "4": {
          titulo: "Quarteto Fantástico",
          imagem: "https://rollingstone.com.br/wp-content/uploads/quarteto_fantastico_primeiros_passos_critica_marvel.jpg",
          descricao: "A origem dos quatro heróis mais icônicos da Marvel, explorando o espaço e a família.",
          duracao: "2h 18m", 
          classificacaoIndicativa: "+10", 
        },
    };

    const filme = id ? filmes[id] : undefined;

    if (!filme) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Filme não encontrado</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{filme.titulo}</Text>
            
            {/* Imagem com tamanho fixo e menor (250x350) */}
            <Image source={{ uri: filme.imagem }} style={styles.image} />
            
            {/* DURAÇÃO E CLASSIFICAÇÃO (Layout simples) */}
            <View style={styles.infoContainer}>
                <Text style={styles.infoText}>
                    Duração: <Text style={styles.infoValue}>{filme.duracao}</Text>
                </Text>
                <Text style={styles.infoText}>
                    Classificação: <Text style={styles.infoValue}>{filme.classificacaoIndicativa}</Text>
                </Text>
            </View>

            <Text style={styles.desc}>{filme.descricao}</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.back()}
                activeOpacity={0.7}
            >
                <Text style={styles.buttonText}>Voltar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center", // Centraliza o conteúdo verticalmente
        alignItems: "center",
        padding: 20,
        backgroundColor: "#fbde77ff",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 15,
        textAlign: 'center',
    },
    desc: {
        fontSize: 18,
        marginTop: 15,
        textAlign: "center",
        paddingHorizontal: 10,
    },
    // IMAGEM: Tamanho fixo e menor
    image: {
        width: 250, 
        height: 350, 
        borderRadius: 15,
        marginBottom: 10,
    },
    // Contêiner de Duração e Classificação (Simples)
    infoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '85%',
        marginBottom: 10,
        paddingHorizontal: 5,
    },
    infoText: {
        fontSize: 16,
        color: '#555',
    },
    infoValue: {
        fontWeight: 'bold',
        color: '#000',
    },
    button: {
        marginTop: 30, // Mais espaço
        backgroundColor: "#ff9f9f", 
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    buttonText: {
        fontSize: 18,
        color: "#fff",
        fontWeight: "bold",
    },
});