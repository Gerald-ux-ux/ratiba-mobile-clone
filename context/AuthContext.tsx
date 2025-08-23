import { GET } from "@/actions/apiMethods";
import { login, register } from "@/actions/auth/actions";
import { LoginUserData, RegisterRequest } from "@/actions/auth/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNotifications } from "react-native-notificated";

type AuthContextProps = {
  user: LoginUserData | null;
  userId: string | null;
  isLoading: boolean;
  doLogin: (email: string, password: string) => Promise<void>;
  doLogout: () => void;
  doRegister: (item: RegisterRequest) => Promise<void>;
  accessToken: string | null;
  isLoggedIn: boolean;
};

export const AuthContext = createContext<
  React.PropsWithChildren<AuthContextProps | undefined>
>(
  // @ts-expect-error - since typescript throws an error here that we handle elsewhere
  undefined
);
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<LoginUserData | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const { notify } = useNotifications();

  useEffect(() => {
    const loadAuthData = async () => {
      const token = await AsyncStorage.getItem("access_token");
      setAccessToken(token);
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      const storedUserId = await AsyncStorage.getItem("user_id");
      if (storedUserId) {
        setUserId(storedUserId);
      }
    };
    loadAuthData();
  }, []);

  const fetchAndStoreUserId = async () => {
    try {
      const response = await GET<{ user_id: string }>("/auth/me/user-id");
      if (response.data) {
        await AsyncStorage.setItem("user_id", response.data.user_id);
        setUserId(response.data.user_id);
      }
    } catch (e) {
      console.error("Failed to fetch and store user ID", e);
      // Handle error appropriately
    }
  };

  const doLogin = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await login({ email, password });
      console.log("response", response.data);
      if (response.status === 200) {
        const d = response.data.data as unknown as LoginUserData;
        await AsyncStorage.setItem("access_token", d.access_token);
        await AsyncStorage.setItem("user", JSON.stringify(d));
        setAccessToken(d.access_token);
        setUser(d);
        await fetchAndStoreUserId(); // Fetch and store user ID after login
      }
    } catch (error) {
      // setError(error.message);
      notify("error", {
        params: {
          title: "Login failed",
          description: "Please check your email and password",
        },
      });
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const doLogout = async () => {
    console.log("logout");
    await AsyncStorage.removeItem("access_token");
    await AsyncStorage.removeItem("user");
    await AsyncStorage.removeItem("user_id");
    setAccessToken(null);
    setUser(null);
    setUserId(null);

    router.replace("/(auth)/login");
  };

  const doRegister = async (item: RegisterRequest) => {
    console.log("register", item);
    setIsLoading(true);
    try {
      const response = await register(item);
      if (response.status === 200) {
        notify("success", {
          params: {
            title: "Registration successful",
            description: "Please login to continue",
          },
        });
        setTimeout(() => {
          router.replace("/(auth)/login");
        }, 2000);
      }
    } catch (error) {
      notify("error", {
        params: {
          title: "Registration failed",
          description: "Please try again",
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isLoggedIn = useMemo(() => {
    return accessToken != null;
  }, [accessToken]);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        user,
        userId,
        isLoading,
        doLogin,
        doLogout,
        doRegister,
        isLoggedIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
