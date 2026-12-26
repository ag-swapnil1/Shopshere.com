
import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser } from "../services/authApi";

const getInitial = () => {
  const userLocal = localStorage.getItem("user");

  if (!userLocal || userLocal === "undefined") {
    return null;
  }

  try {
    return JSON.parse(userLocal);
  } catch (error) {
    localStorage.removeItem("user");
    return null;
  }
};

const authContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitial);
  
  const logout = () => {
    setUser(null)
  }

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  return (
    <authContext.Provider value={{ user, setUser, logout }}>
      {children}
    </authContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(authContext);
};
