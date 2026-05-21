import {
  StyleSheet,
  Text,
  View,
  Button,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

//Campo do usuario
// Campo Senha
// Botão entrar --> vai para home
// Botão cadastrar --> vai para cadastro

export default function App() {
  const navigation = useNavigation();

  const [usuario, setUsuario] = useState("");

  const [senha, setSenha] = useState("");

  const login = () => {
    if (senha === "1234" && usuario === "admin") {
      navigation.navigate("Home", { user: usuario });
    } else {
      alert("Os dados estão errados");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.login}>FAÇA SEU LOGIN</Text>

      <TextInput
        style={styles.textUsuario}
        placeholder="Digite seu usuario"
        value={usuario}
        onChangeText={(value) => setUsuario(value)}
      />
      <TextInput
        style={styles.textSenha}
        placeholder="Digite sua senha"
        secureTextEntry={true}
        value={senha}
        onChangeText={(value) => setSenha(value)}
      />
      <TouchableOpacity
        style={styles.buttonEntrar}
        title="Entrar"
        onPress={login}
      >
        <Text>ENTRAR</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonCadastrar}
        title="Cadastro"
        onPress={() => navigation.navigate("Cadastro")}
      >
        <Text>CADASTRO</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E9D29C",
    alignItems: "center",
    justifyContent: "center",
  },

  login: {
    fontSize: 30,
    fontStyle: "italic",
    color: "#305504ff",
    fontWeight: "bold",
    marginBottom: 30,
  },

  textUsuario: {
    justifyContent: "center",
    textAlign: "center",
    fontSize: 15,
    color: "#000000ff",
    backgroundColor: "#a9a158ff",
    width: 150,
    height: 50,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
  },
  textSenha: {
    justifyContent: "center",
    textAlign: "center",
    fontSize: 15,
    color: "#000000ff",
    backgroundColor: "#a9a158ff",
    width: 150,
    height: 50,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
  },
  buttonCadastrar: {
    justifyContent: "center",
    alignItems: "center",
    color: "#000000ff",
    backgroundColor: "#899a51ff",
    width: 95,
    height: 40,
    borderRadius: 25,
    marginVertical: 5,
    marginHorizontal: 70,
    shadowOffset: { width: 5, height: 3 }, //deslocamente width: direita ou esquerda. height: cima ou baixo
    shadowOpacity: 0.5, //transparencia
    shadowRadius: 10, //desfoque da sombra
    shadowColor: "#405111ff",
  },
  buttonEntrar: {
    justifyContent: "center",
    alignItems: "center",
    color: "#000000ff",
    backgroundColor: "#899a51ff",
    width: 95,
    height: 40,
    borderRadius: 25,
    marginTop: 20,
    marginVertical: 5,
    marginHorizontal: 70,
    shadowOffset: { width: 5, height: 3 }, //deslocamente width: direita ou esquerda. height: cima ou baixo
    shadowOpacity: 0.5, //transparencia
    shadowRadius: 10, //desfoque da sombra
    shadowColor: "#405111ff",
  },
});
