"use client";

import { createContext, useContext, useState } from 'react';

type AuthContextType = {
  isLoggedIn: boolean;
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
  authenticate: () => void;
  deauthenticate: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  //temporarily true
  const [isAdmin, setIsAdmin] = useState(true);

  function login() {
    setIsLoggedIn(true);
  }

  function logout() {
    setIsLoggedIn(false);
  }

  function authenticate() {
    setIsAdmin(true);
  }

  function deauthenticate() {
    setIsAdmin(false);
  }


  const value = {
    isLoggedIn,
    isAdmin,
    login,
    logout,
    authenticate,
    deauthenticate
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
}