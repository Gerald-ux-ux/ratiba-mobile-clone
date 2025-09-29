import { router } from "expo-router";
import React from "react";
import { TouchableOpacity } from "react-native";
import { ChevronLeftIcon } from "react-native-heroicons/outline";

export default function BackBtn() {
  return (
    <TouchableOpacity onPress={() => router.back()}>
      <ChevronLeftIcon color="#fff" size={20} />
    </TouchableOpacity>
  );
}
