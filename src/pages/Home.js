import { StyleSheet, Text, View, Button, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
//Texto de boas-vindas
//Exibir nome do usuário cadastrado
// Botão --> login

export default function Home() {
  const navigation = useNavigation();

  const route = useRoute();
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.bemVindo}> SEJA BEM-VINDO</Text>
      <Text style={styles.apresentacao}>
        {user} obrigado por fazer login/cadastro
      </Text>

      <TouchableOpacity
        style={styles.irLogin}
        title="Ir para Login!"
        onPress={() => navigation.navigate("Login")}
      >
        <Text>Ir para Login!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#52110F",
    alignItems: "center",
    justifyContent: "center",
  },

  bemVindo: {
    fontStyle: "italic",
    fontSize: 30,
    fontWeight: "bold",
    color: "#EAD39D",
    marginBottom: 30,
  },

  apresentacao: {
    fontSize: 15,
    fontStyle: "normal",
    fontWeight: "bold",
    color: "#c5b080ff",
    marginBottom: 35,
  },

  irLogin: {
    justifyContent: "center",
    alignItems: "center",
    color: "#D3A56E",
    backgroundColor: "#EAD39D",
    width: 100,
    height: 45,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
    shadowOffset: { width: 5, height: 3 }, //deslocamente width: direita ou esquerda. height: cima ou baixo
    shadowOpacity: 0.5, //transparencia
    shadowRadius: 10, //desfoque da sombra
    shadowColor: "#D6A36B",
    elevation: 5,
  },
});
