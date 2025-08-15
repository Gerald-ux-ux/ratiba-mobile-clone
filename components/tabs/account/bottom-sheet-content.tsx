import CustomBtn from "@/components/common/custom-btn";
import React, { useState } from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { CheckCircleIcon, XMarkIcon } from "react-native-heroicons/outline";

const userAvatar = require("../../../assets/images/Rectangle.png");

const mockAccounts = [
  {
    avatar: "LK",
    name: "Lara K",
    email: "lk@gmail.com",
  },
  {
    avatar: userAvatar,
    name: "Jane Doe",
    email: "janedoe@gmail.com",
  },
  {
    avatar: "GK",
    name: "Gerald K",
    email: "geraldk@gmail.com",
  },
];

type BottomSheetContentProps = {
  onClose?: () => void;
};

export default function BottomSheetContent({
  onClose,
}: BottomSheetContentProps) {
  const [selectedAccount, setSelectedAccount] = useState("janedoe@gmail.com");

  return (
    <View className="flex-1 px-6 w-full">
      <View className="flex flex-row items-center justify-between mb-6">
        <Text className="text-lg font-medium">Select your profile</Text>
        <TouchableOpacity
          onPress={onClose}
          className="rounded-full items-center flex justify-center h-8 w-8 bg-gray-100"
        >
          <XMarkIcon size={24} color="#555555" />
        </TouchableOpacity>
      </View>
      <View className="flex-1 ">
        <FlatList
          data={mockAccounts}
          ItemSeparatorComponent={() => (
            <View className="h-[1px] bg-gray-200" />
          )}
          keyExtractor={(item) => item.email}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedAccount(item.email)}
              className="flex-row my-4 items-center justify-between py-3"
            >
              <View className="flex-row items-center">
                {typeof item.avatar === "string" ? (
                  <View className="w-10 h-10 rounded-full bg-secondary items-center justify-center">
                    <Text className="text-white font-bold">{item.avatar}</Text>
                  </View>
                ) : (
                  <Image
                    source={item.avatar}
                    className="w-10 h-10 rounded-full"
                  />
                )}
                <View className="ml-3">
                  <Text className="font-semibold text-base">{item.name}</Text>
                  <Text className="text-gray-500">{item.email}</Text>
                </View>
              </View>
              {selectedAccount === item.email && (
                <CheckCircleIcon size={24} color="#17937D" />
              )}
            </TouchableOpacity>
          )}
        />
      </View>
      <View className="pt-4  mt-6 border-secondary">
        <CustomBtn>Switch organization</CustomBtn>
      </View>
    </View>
  );
}
