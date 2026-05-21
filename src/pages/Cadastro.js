import {
  StyleSheet,
  Text,
  View,
  Button,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";

// Campo Nome
// Campo Email
// Campo Senha
// Botão Cadastrar -- message: Cadastro realizado --> Ir para home
// Botão Voltar --> Login

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigation = useNavigation();

  const cadastrar = () => {
    //alert(nome);
    //alert(email);
    //alert(senha);

    if (nome === "" || email === "" || senha === "") {
      alert("Algum campo não foi preenchido!");
    } else {
      alert("Cadastro realizado");
      navigation.navigate("Home", { user: nome });
    }

    // if (senha === "1234" && usuario === "admin") {
    //   navigation.navigate("Home");
    // } else {
    //   alert("Os dados estão errados");
    // }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.façaCadastro}>FAÇA SEU CADASTRO</Text>
      <TextInput
        style={styles.textNome}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={(value) => setNome(value)}
      />
      <TextInput
        style={styles.textEmail}
        placeholder="Digite seu email"
        value={email}
        onChangeText={(value) => setEmail(value)}
      />
      <TextInput
        style={styles.textSenha}
        placeholder="Digite sua senha"
        secureTextEntry={true}
        value={senha}
        onChangeText={(value) => setSenha(value)}
      />

      <TouchableOpacity
        style={styles.buttonCadastrar}
        title="Cadastrar"
        onPress={cadastrar}
      >
        <Text>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.voltar}
        title="Voltar para Login!"
        onPress={() => navigation.navigate("Login")}
      >
        <Text>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#65743b",
    alignItems: "center",
    justifyContent: "center",
  },
  façaCadastro: {
    fontSize: 30,
    fontStyle: "italic",
    fontWeight: "bold",
    color: "#210222",
    marginBottom: 25,
  },
  textNome: {
    justifyContent: "center",
    textAlign: "center",
    fontSize: 15,
    color: "#000000ff",
    backgroundColor: "#EAD39D",
    width: 150,
    height: 55,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
  },
  textEmail: {
    justifyContent: "center",
    textAlign: "center",
    fontSize: 15,
    color: "#000000ff",
    backgroundColor: "#EAD39D",
    width: 150,
    height: 55,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
  },
  textSenha: {
    justifyContent: "center",
    textAlign: "center",
    fontSize: 15,
    color: "#000000ff",
    backgroundColor: "#EAD39D",
    width: 150,
    height: 55,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
  },

  buttonCadastrar: {
    justifyContent: "center",
    alignItems: "center",
    color: "#D3A56E",
    backgroundColor: "#d3a944ff",
    width: 95,
    height: 40,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
    shadowOffset: { width: 5, height: 3 }, //deslocamente width: direita ou esquerda. height: cima ou baixo
    shadowOpacity: 0.3, //transparencia
    shadowRadius: 10, //desfoque da sombra
    shadowColor: "#F5FDB0",
    elevation: 5,
  },

  voltar: {
    justifyContent: "center",
    alignItems: "center",
    color: "#D3A56E",
    backgroundColor: "#d3a944ff",
    width: 95,
    height: 40,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
    shadowOffset: { width: 5, height: 3 }, //deslocamente width: direita ou esquerda. height: cima ou baixo
    shadowOpacity: 0.3, //transparencia
    shadowRadius: 10, //desfoque da sombra
    shadowColor: "#F5FDB0",
    elevation: 5,
  },
});
