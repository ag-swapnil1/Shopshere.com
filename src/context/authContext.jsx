
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { getCurrentUser } from "../services/authApi";

const getInitialUser = () => {
  const userLocal = localStorage.getItem("user");

  if (!userLocal || userLocal === "undefined") {
    return null;
  }

  try {
    return JSON.parse(userLocal);
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

const getInitialAccessToken = () => {
  return localStorage.getItem("accessToken") || null;
};

const authContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialUser);
  const [accessToken, setAccessToken] = useState(
    getInitialAccessToken
  );

  const [loading, setLoading] = useState(true);

  const login = ({
    accessToken,
    refreshToken,
    ...profile
  }) => {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);

    setAccessToken(accessToken);
    setUser(profile);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    setUser(null);
    setAccessToken(null);
  };

  // Restore and verify the saved session.
  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const savedToken = localStorage.getItem("accessToken");

        if (!savedToken) {
          if (isMounted) setUser(null);
          return;
        }

        const data = await getCurrentUser();

        if (isMounted) {
          setUser(data);
        }
      } catch (error) {
        const status = error.response?.status;

        // Invalid or expired session that could not be refreshed.
        if ([401, 403].includes(status)) {
          logout();
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  // Synchronize refreshed access tokens with React state.
  useEffect(() => {
    const handleTokenRefresh = () => {
      setAccessToken(
        localStorage.getItem("accessToken")
      );
    };

    const handleSessionExpired = () => {
      logout();
    };

    window.addEventListener(
      "shopsphere:tokens-refreshed",
      handleTokenRefresh
    );

    window.addEventListener(
      "shopsphere:session-expired",
      handleSessionExpired
    );

    return () => {
      window.removeEventListener(
        "shopsphere:tokens-refreshed",
        handleTokenRefresh
      );

      window.removeEventListener(
        "shopsphere:session-expired",
        handleSessionExpired
      );
    };
  }, []);

  // Persist user information.
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  return (
    <authContext.Provider
      value={{
        user,
        accessToken,
        loading,
        isAuthenticated: Boolean(user),
        setUser,
        login,
        logout,
      }}
    >
      {children}
    </authContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(authContext);
};
