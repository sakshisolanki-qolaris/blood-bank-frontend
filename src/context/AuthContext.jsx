import {
  createContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import PropTypes from "prop-types"; // Imported PropTypes
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get("/auth/me");
        setUser(response.data.user);
        localStorage.setItem("user", JSON.stringify(response.data.user));
      } catch (error) {
        console.warn(
          "No active session:",
          error?.message || "Verification failed",
        );
        localStorage.removeItem("user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = useCallback(
    async (phoneNumber, password) => {
      try {
        const response = await api.post("/auth/login-admin", {
          phoneNumber,
          password,
        });

        const { user: userData } = response.data;
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        navigate("/search");
      } catch (error) {
        console.error(
          "Login failed:",
          error.response?.data?.message || error.message,
        );
        throw error;
      }
    },
    [navigate],
  );

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error(
        "Logout error:",
        error?.message || "Failed to terminate session",
      );
    } finally {
      localStorage.removeItem("user");
      setUser(null);
      navigate("/");
    }
  }, [navigate]);
  const contextValue = useMemo(
    () => ({
      user,
      loading,
      login,
      logout,
    }),
    [user, loading, login, logout],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
