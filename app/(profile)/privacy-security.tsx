import { GradientHeader } from "@/components/GradientHeader";
import { ChevronLeftIcon } from "@/components/icons/ChevronLeftIcon";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { ChevronRightIcon } from "react-native-heroicons/outline";

export default function PrivacySecurity() {
  const items = [
    {
      label: "Reset password",
      action: () => router.push("/(auth)/reset-password"),
    },
    {
      label: "Privacy Policy",
      action: () => {},
    },
    {
      label: "Terms and Conditions",
      action: () => {},
    },
    {
      label: "Delete account",
      action: () => {},
      isDestructive: true,
    },
  ];
  return (
    <View className="bg-white flex-1">
      <GradientHeader
        between={
          <View className="flex-row items-center my-4 justify-between  w-full">
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon />
            </TouchableOpacity>

            <Text className="text-white text-lg font-bold">
              Privacy & Security
            </Text>
            <Text className=""></Text>
          </View>
        }
      />
      <View className="p-4">
        {items.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={item.action}
            className="flex-row justify-between items-center py-4 border-b border-gray-200"
          >
            <Text
              className={`${
                item.isDestructive ? "text-red-500" : "text-black"
              }`}
            >
              {item.label}
            </Text>
            <ChevronRightIcon
              color={item.isDestructive ? "red" : "gray"}
              size={20}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
