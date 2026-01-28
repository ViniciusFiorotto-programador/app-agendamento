import { signOut } from "firebase/auth";
import { useContext, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { UserContext } from "../context/UserContext";
import { auth } from "../firebase/firebaseConfig";

export default function Home({ navigation }) {
  const { userInfo, logoutUser } = useContext(UserContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-250)).current;

  const isModerator = userInfo?.role === "moderator";

  const toggleMenu = () => {
    Animated.timing(slideAnim, {
      toValue: menuOpen ? -250 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();

    setMenuOpen(!menuOpen);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logoutUser();
      navigation.replace("Login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={toggleMenu} style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          {isModerator ? "Área do Moderador" : "Home"}
        </Text>

        <View style={{ width: 40 }} />
      </View>

      {/* OVERLAY */}
      {menuOpen && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={toggleMenu}
        />
      )}

      {/* MENU LATERAL */}
      <Animated.View style={[styles.sideMenu, { left: slideAnim }]}>
        {/* PERFIL */}
        <View style={styles.profileArea}>
          <Text style={styles.bigUserIcon}>👤</Text>
          <Text style={styles.profileName}>
            {isModerator ? "Moderador" : "Usuário"}
          </Text>
          {userInfo?.email && (
            <Text style={styles.profileEmail}>{userInfo.email}</Text>
          )}
        </View>

        {/* USUÁRIO NORMAL */}
        {!isModerator && (
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              toggleMenu();
              navigation.navigate("Schedule");
            }}
          >
            <Text style={styles.menuItemText}>📅 Agendar aula</Text>
          </TouchableOpacity>
        )}

        {/* MODERADOR */}
        {isModerator && (
          <>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>➕ Criar horários</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>✏️ Editar horários</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>🗑️ Remover horários</Text>
            </TouchableOpacity>
          </>
        )}

        {/* SAIR */}
        <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
          <Text style={[styles.menuItemText, { color: "red" }]}>
            Sair
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  topBar: {
    width: "100%",
    height: 60,
    backgroundColor: "#f2f2f2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    elevation: 2,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },

  menuButton: {
    padding: 5,
  },

  menuIcon: {
    fontSize: 28,
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width,
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
  },

  sideMenu: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 250,
    backgroundColor: "#d9ebff",
    paddingTop: 60,
    paddingHorizontal: 15,
    elevation: 5,
  },

  profileArea: {
    alignItems: "center",
    marginBottom: 30,
  },

  bigUserIcon: {
    fontSize: 60,
  },

  profileName: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "bold",
  },

  profileEmail: {
    fontSize: 12,
    color: "#555",
    marginTop: 4,
  },

  menuItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: "#aac8e8",
  },

  menuItemText: {
    fontSize: 16,
  },
});


