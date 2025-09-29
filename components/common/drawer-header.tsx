import { useAuth } from "@/context/AuthContext";
import { getInitials } from "@/utils/helper";
import React from "react";
import { Text, View } from "react-native";

const DrawerHeader = () => {
  const { user } = useAuth();
  return (
    <View className="p-6">
      <View className="flex-row items-center">
        <View className="w-16 h-16 rounded-full bg-primary items-center justify-center">
          <Text className="text-white text-2xl font-bold">
            {getInitials(user?.first_name, user?.last_name)}
          </Text>
        </View>
        <View className="ml-4">
          <Text className="text-lg font-bold">
            {user?.first_name} {user?.last_name}
          </Text>
          <Text className="text-gray-500">PHD, Doctor</Text>
        </View>
      </View>
    </View>
  );
};

export default DrawerHeader;
