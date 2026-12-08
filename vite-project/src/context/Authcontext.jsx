

import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [user, setUser] = useState(null);

  // REGISTER USER
  function signup(name, email, password) {
    const newAccount = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password,
    };

    setAccount(newAccount);

    setUser({
      name: newAccount.name,
      email: newAccount.email,
    });

    return true;
  }

  // LOGIN USER
  function login(email, password) {
    if (!account) {
      return false;
    }

    const enteredEmail = email.trim().toLowerCase();

    if (
      account.email === enteredEmail &&
      account.password === password
    ) {
      setUser({
        name: account.name,
        email: account.email,
      });

      return true;
    }

    return false;
  }

  // LOGOUT USER
  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

