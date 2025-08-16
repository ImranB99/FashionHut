import React, { useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase.init";
import { AuthContext } from "./AuthContext";

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading,setLoading]=useState(true)

  //Register
  const createUser = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password);
  };

  //Login
  const login = (email, password) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth, email, password);
  };

  // login with google
  const googleLogin = () => {
    setLoading(true)
    return signInWithPopup(auth, provider);
  };

  // LogOut
  const logout = () => {
    setLoading(true)
    return signOut(auth);
  };

// Auth state change
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  if (currentUser) {
    setUser(currentUser);
  } else {
    setUser(null);
  }
  setLoading(false); // 🔥 সবশেষে অবশ্যই দিতে হবে
});


  // cleanup function
  return () => unsubscribe();
}, []);


  const userInfo = {
    user,
    loading,
    createUser,
    login,
    googleLogin,
    logout
  };

  return (
    <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
