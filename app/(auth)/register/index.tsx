import RegisterForm from "@/components/auth/register-form";
import { GradientHeader } from "@/components/GradientHeader";
import React from "react";
import { View } from "react-native";

type Props = {};

const Register = (props: Props) => {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Create account"
        subtitle="Enter your information to get your account ready"
        fontWeight="bold"
      />
      <View className="mt-2 p-6">
        <RegisterForm />
      </View>
    </View>
  );
};

export default Register;
