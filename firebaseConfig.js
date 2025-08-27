// firebaseConfig.ts
import firebase from "firebase/compat/app";
import "firebase/compat/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB5uqyYKYGXT_DUFV6DovQKVhW42zXyNDw",
  authDomain: "okaboka-app.firebaseapp.com",
  projectId: "okaboka-app",
  storageBucket: "okaboka-app.appspot.com",
  messagingSenderId: "485466542050",
  appId: "1:485466542050:web:9a34a61303579cce5bf3bb"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();

export { auth, firebaseConfig };
export default firebase;
