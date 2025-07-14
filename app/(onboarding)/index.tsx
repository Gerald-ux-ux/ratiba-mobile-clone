import CustomBtn from "@/components/common/custom-btn";
import { useAuth } from "@/context/AuthContext";
import React from "react";
import { Text, View } from "react-native";

const Onboarding = () => {
  const { doLogout } = useAuth();
  return (
    <View className="flex-1 items-center justify-center">
      <Text>I am logged in, onboarding screen</Text>
      <CustomBtn variant="secondary" onPress={() => doLogout()}>
        Logout
      </CustomBtn>
    </View>
  );
};

export default Onboarding;
