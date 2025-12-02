import React, { createContext, useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  getAuth,
  GithubAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import app from "../Firebase/firebase.config";

export const AuthContext = createContext();

const auth = getAuth(app);

//google provider
const googleProvider = new GoogleAuthProvider();

// github provider
const githubProvider = new GithubAuthProvider()

//----------------------------------------------------//


const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // console.log(user);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const LoginUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };
  const forgotPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };
  const logOut = () => {
    return signOut(auth);
  };

  //   google auth 

  const googleAuthProvider = () => {
    return signInWithPopup(auth, googleProvider);
  };

  // github auth 

  const githubAuthProvider = ()=>{
    return signInWithPopup(auth, githubProvider);
  }

 

  useEffect(() => {
    const unsubscirbe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => {
      unsubscirbe();
    };
  }, []);

  const authData = {
    user,
    forgotPassword,
    setLoading,
    loading,
    updateUser,

    logOut,
    LoginUser,
    setUser,
    createUser,
    googleAuthProvider,
    githubAuthProvider
  };
  return <AuthContext value={authData}>{children}</AuthContext>;
};

export default AuthProvider;
