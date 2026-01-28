// services/userService.js

import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

// 🔹 Criar usuário no Firestore
export const createUserInFirestore = async (uid, email) => {
  const userRef = doc(db, "users", uid);

  await setDoc(userRef, {
    email,
    role: "user",     // padrão
    credits: 0,       // começa sem créditos
    createdAt: new Date(),
  });
};

// 🔹 Buscar usuário
export const getUserFromFirestore = async (uid) => {
  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) return null;
  return snapshot.data();
};

// 🔹 Atualizar créditos
export const updateUserCredits = async (uid, credits) => {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, { credits });
};
