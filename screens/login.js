import {
  onAuthStateChanged,
  signInWithEmailAndPassword
} from "firebase/auth";
import { useContext, useEffect, useState } from "react";
import {
  Alert,
  Button,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { UserContext } from "../context/UserContext";
import { auth } from "../firebase/firebaseConfig";

const MODERATOR_CODE = "1234ADMIN";

export default function Login({ navigation }) {
  const { setUser } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showModerator, setShowModerator] = useState(false);
  const [moderatorCode, setModeratorCode] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser({
          uid: user.uid,
          email: user.email,
          role: "user",
        });
        navigation.replace("Home");
      }
    });
    return unsub;
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert("Erro", "Preencha todos os campos");
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        cleanPassword
      );

      setUser({
        uid: cred.user.uid,
        email: cred.user.email,
        role: "user",
      });

      navigation.replace("Home");
    } catch (err) {
      Alert.alert("Erro", "Email ou senha inválidos.");
    }
  };

  const handleModeratorLogin = () => {
    if (moderatorCode === MODERATOR_CODE) {
      setUser({
        uid: "MODERATOR",
        email: "moderator@app",
        role: "moderator",
      });

      setShowModerator(false);
      setModeratorCode("");
      navigation.replace("Home");
    } else {
      Alert.alert("Erro", "Código de moderador inválido.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entrar</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <Button title="Entrar" onPress={handleLogin} />
      <View style={{ height: 10 }} />

      <Button
        title="Entrar como moderador"
        onPress={() => setShowModerator(true)}
      />

      <View style={{ height: 10 }} />

      <Button
        title="Criar conta"
        onPress={() => navigation.navigate("SignUp")}
      />

      <Modal visible={showModerator} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              Código do moderador
            </Text>

            <TextInput
              placeholder="Digite o código"
              value={moderatorCode}
              onChangeText={setModeratorCode}
              style={styles.input}
            />

            <Button title="Entrar" onPress={handleModeratorLogin} />
            <View style={{ height: 10 }} />
            <Button
              title="Cancelar"
              onPress={() => setShowModerator(false)}
            />
          </View>
        </View>
      </Modal>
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
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: "center",
  },
});


