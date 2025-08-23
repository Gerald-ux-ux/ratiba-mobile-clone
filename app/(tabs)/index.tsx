import { useGetUserIndustriesQuery } from "@/actions/onboarding/mutations";
import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { SafeAreaView } from "react-native";

export default function Index() {
  const { userId } = useAuth();
  const { isSuccess, isLoading } = useGetUserIndustriesQuery(userId ?? "");

  useEffect(() => {
    if (isSuccess) {
      router.push("/(tabs)/account");
    }
  }, [isSuccess]);

  if (isLoading || !userId) {
    return (
      <SafeAreaView className="flex-1 bg-white justify-center items-center">
        {/* <ActivityIndicator /> */}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white justify-center items-center">
      {/* This will be briefly visible if the fetch is very fast or fails silently */}
      {/* <ActivityIndicator /> */}
    </SafeAreaView>
  );
}
