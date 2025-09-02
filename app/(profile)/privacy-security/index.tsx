import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { ChevronRightIcon } from "react-native-heroicons/outline";

export default function PrivacySecurity() {
  const items = [
    {
      label: "Reset password",
      route: "/privacy-security/reset-password",
    },
    {
      label: "Privacy Policy",
      route: "/privacy-security/privacy-policy",
    },
    {
      label: "Terms and Conditions",
      route: "/privacy-security/terms-and-conditions",
    },
    {
      label: "Delete account",
      route: "/privacy-security/delete-account",
      isDestructive: true,
    },
  ];
  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex items-center justify-center mr-4">
            <HeaderTitle fontWeight="bold">Privacy & Security </HeaderTitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>

      <View className="p-4">
        {items.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => router.push(item.route as string)}
            className={`flex-row justify-between items-center py-4 ${
              item.isDestructive ? "mt-8" : "border-b border-gray-200"
            }`}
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
