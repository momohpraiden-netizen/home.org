
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(() => {
    const savedAccount = localStorage.getItem("homeAccount");
    return savedAccount ? JSON.parse(savedAccount) : null;
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("homeUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // REGISTER USER
  function signup(name, email, password) {
    const newAccount = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    setAccount(newAccount);

    setUser({
      name: newAccount.name,
      email: newAccount.email,
    });

    localStorage.setItem("homeAccount", JSON.stringify(newAccount));
    localStorage.setItem(
      "homeUser",
      JSON.stringify({
        name: newAccount.name,
        email: newAccount.email,
      })
    );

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
      const loggedInUser = {
        name: account.name,
        email: account.email,
      };

      setUser(loggedInUser);
      localStorage.setItem("homeUser", JSON.stringify(loggedInUser));

      return true;
    }

    return false;
  }

  // LOGOUT USER
  function logout() {
    setUser(null);
    localStorage.removeItem("homeUser");
  }

  return (
    <AuthContext.Provider
      value={{
        account,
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
