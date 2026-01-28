// firebase/firebaseConfig.js

import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuração do Firebase (SUAS CHAVES)
const firebaseConfig = {
  apiKey: "AIzaSyDR5A0TKalA_dwmughBT9FV7gveAxEGm7U",
  authDomain: "meeuapp2.firebaseapp.com",
  projectId: "meeuapp2",
  storageBucket: "meeuapp2.firebasestorage.app",
  messagingSenderId: "1044283988324",
  appId: "1:1044283988324:web:06c1620b96dfa2bee54271",
  measurementId: "G-BJ4G3CYY9R"
};

// Inicializa o app
const app = initializeApp(firebaseConfig);

// EXPORTAÇÃO CORRETA PARA REACT NATIVE: Inicializa Auth com persistência AsyncStorage
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

// Exporta o Firestore
export const db = getFirestore(app);