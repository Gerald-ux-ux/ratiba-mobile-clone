import { GET } from "@/actions/apiMethods";
import { login, register } from "@/actions/auth/actions";
import { LoginUserData, RegisterRequest } from "@/actions/auth/types";
import type { Industry } from "@/actions/onboarding/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNotifications } from "react-native-notificated";

type AuthContextProps = {
  user: LoginUserData | null;
  userId: string | null;
  isLoading: boolean;
  navigationTarget: "/(auth)/login" | "/(tabs)" | "/(onboarding)/welcome" | null;
  clearNavigationTarget: () => void;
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
  const [isLoading, setIsLoading] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [navigationTarget, setNavigationTarget] =
    useState<AuthContextProps["navigationTarget"]>(null);
  const { notify } = useNotifications();
  const authRestoreStarted = useRef(false);
  const clearNavigationTarget = useCallback(
    () => setNavigationTarget(null),
    []
  );

  useEffect(() => {
    if (authRestoreStarted.current) return;
    authRestoreStarted.current = true;

    const restoreAuthDataOnBoot = async () => {
      try {
        const [token, storedUser, storedUserId] = await Promise.all([
          AsyncStorage.getItem("access_token"),
          AsyncStorage.getItem("user"),
          AsyncStorage.getItem("user_id"),
        ]);

        if (token) {
          setAccessToken(token);
          setUser(storedUser ? (JSON.parse(storedUser) as LoginUserData) : null);
          setUserId(storedUserId);
          setNavigationTarget("/(tabs)");
        } else {
          await AsyncStorage.multiRemove(["user", "user_id"]);
          setAccessToken(null);
          setUser(null);
          setUserId(null);
          setNavigationTarget("/(auth)/login");
        }
      } catch (error) {
        console.error("Failed to restore auth data on app startup", error);
        try {
          await AsyncStorage.multiRemove(["access_token", "user", "user_id"]);
        } catch (storageError) {
          console.error("Failed to clear invalid stored auth data", storageError);
        }
        setAccessToken(null);
        setUser(null);
        setUserId(null);
        setNavigationTarget("/(auth)/login");
        notify("error", {
          params: {
            title: "Unable to restore your session",
            description: "Please sign in again.",
          },
        });
      } finally {
        setIsLoading(false);
      }
    };

    void restoreAuthDataOnBoot();
  }, [notify]);

  const fetchUserId = async (): Promise<string> => {
    const response = await GET<{ user_id: string }>("/auth/me/user-id");
    const id = response.data?.user_id;
    if (!id) {
      throw new Error("The login response did not include a user ID.");
    }
    return id;
  };

  const doLogin = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await login({ email, password });
      if (response.status !== 200) {
        throw new Error("The login request was unsuccessful.");
      }

      const d = response.data.data as unknown as LoginUserData;
      if (!d.access_token) {
        throw new Error("The login response did not include an access token.");
      }

      let loggedInUserId: string;
      let hasCompletedOnboarding: boolean;
      try {
        await AsyncStorage.setItem("access_token", d.access_token);
        loggedInUserId = await fetchUserId();
        const industriesResponse = await GET<Industry[]>(
          `/industry/user-industries/${loggedInUserId}`,
          true
        );
        hasCompletedOnboarding =
          Array.isArray(industriesResponse.data) &&
          industriesResponse.data.length > 0;

        await AsyncStorage.setItem("user", JSON.stringify(d));
        await AsyncStorage.setItem("user_id", loggedInUserId);
      } catch (error) {
        await AsyncStorage.removeItem("access_token");
        await AsyncStorage.removeItem("user");
        await AsyncStorage.removeItem("user_id");
        throw error;
      }

      setAccessToken(d.access_token);
      setUser(d);
      setUserId(loggedInUserId);
      setNavigationTarget(
        hasCompletedOnboarding ? "/(tabs)" : "/(onboarding)/welcome"
      );
    } catch (error) {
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
    setNavigationTarget("/(auth)/login");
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
        navigationTarget,
        clearNavigationTarget,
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
