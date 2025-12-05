import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import {getAuth, initializeAuth, getReactNativePersistence} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';

// Optionally import the services that you want to use
// import {...} from 'firebase/database';
// import {...} from 'firebase/functions';
// import {...} from 'firebase/storage';

// Initialize Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAImT4m0LmtJkB_AxfharThp64QYquR-X8",
    authDomain: "smart-e-commerce-e5be0.firebaseapp.com",
    projectId: "smart-e-commerce-e5be0",
    storageBucket: "smart-e-commerce-e5be0.firebasestorage.app",
    messagingSenderId: "330485321684",
    appId: "1:330485321684:web:60eb00c1cd17497ed39041"
};

const app = initializeApp(firebaseConfig);

initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
})

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
// For more information on how to access Firebase in your project,
// see the Firebase documentation: https://firebase.google.com/docs/web/setup#access-firebase
