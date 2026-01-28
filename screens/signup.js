import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { auth } from "../firebase/firebaseConfig";

export default function SignUp({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!email || !password) {
      return Alert.alert("Erro", "Preencha todos os campos");
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    try {
      await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        cleanPassword
      );
      Alert.alert("Conta criada", "Agora faça login.");
      navigation.replace("Login");
    } catch (err) {
      console.log("SIGNUP ERROR:", err.code, err.message);

      if (err.code === "auth/weak-password") {
        Alert.alert(
          "Erro",
          "A senha deve ter no mínimo 6 caracteres."
        );
      } else if (err.code === "auth/email-already-in-use") {
        Alert.alert("Erro", "Este email já está em uso.");
      } else if (err.code === "auth/invalid-email") {
        Alert.alert("Erro", "Email inválido.");
      } else {
        Alert.alert("Erro", "Não foi possível criar a conta.");
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar conta</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <TouchableOpacity style={styles.btn} onPress={handleSignup}>
        <Text style={styles.btnText}>Cadastrar</Text>
      </TouchableOpacity>

      <View style={{ height: 12 }} />

      <TouchableOpacity
        style={styles.btnSecondary}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.btnTextSecondary}>
          Já tenho conta
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 24, marginBottom: 16, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 12,
    padding: 10,
    borderRadius: 6,
  },
  btn: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontSize: 16 },
  btnSecondary: {
    borderWidth: 1,
    borderColor: "#007bff",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  btnTextSecondary: {
    color: "#007bff",
    fontSize: 16,
  },
});
