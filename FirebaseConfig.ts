import { initializeApp } from 'firebase/app';
import { initializeAuth } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';


const firebaseConfig = {
  apiKey: "AIzaSyCzZ_cJnVVz5ghySsELIh-LKfTUr7tiApQ",
  authDomain: "ecommercedemo-e7f50.firebaseapp.com",
  projectId: "ecommercedemo-e7f50",
  storageBucket: "ecommercedemo-e7f50.firebasestorage.app",
  messagingSenderId: "332291975790",
  appId: "1:332291975790:web:5800060e897026f7c4947f",
  measurementId: "G-TXGKMLFCC0"
};

const app = initializeApp(firebaseConfig);

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { getReactNativePersistence } = require('firebase/auth');

const firebase_auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export { app, firebase_auth };

