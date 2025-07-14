import { GradientHeader } from "@/components/GradientHeader";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";

export default function ResetSuccess() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <GradientHeader />

      <View className="flex-1 items-center mt-12 px-6">
        <View className="bg-primary rounded-full w-12 h-12 items-center justify-center mb-8">
          <Ionicons name="checkmark" size={36} color="#fff" />
        </View>

        <Text className="text-center text-xl font-bold mb-2">
          Your password has been reset
        </Text>

        <Text className="text-center text-base text-gray-500 mb-8">
          You have successfully reset your password, use your new password to
          log in
        </Text>

        <Pressable
          className="bg-primary rounded-md py-3 px-8  items-center"
          onPress={() => router.replace("/login")}
        >
          <Text className="text-white font-semibold text-base">
            Continue to log in
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
