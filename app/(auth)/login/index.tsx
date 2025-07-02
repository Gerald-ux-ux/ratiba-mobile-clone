import { GradientHeader } from "@/components/GradientHeader";
import LoginForm from "@/components/auth/login-form";
import React from "react";
import { View } from "react-native";

type Props = {};

const Login = (props: Props) => {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Log in"
        subtitle="Welcome back, sign in to continue"
        fontWeight="bold"
      />
      <View className="mt-12 p-4">
        <LoginForm />
      </View>
    </View>
  );
};

export default Login;
