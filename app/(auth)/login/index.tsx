import {
  GradientHeader,
  HeaderCenter,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
} from "@/components/GradientHeader";
import LoginForm from "@/components/auth/login-form";
import React from "react";
import { View } from "react-native";

const Login = () => {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader>
        <HeaderRow className="py-6">
          <HeaderCenter className="px-4">
            <HeaderTitle fontWeight="bold" className="">
              Log in
            </HeaderTitle>
            <HeaderSubtitle className="">
              Welcome back, sign in to continue
            </HeaderSubtitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>
      <View className=" mt-4 p-4">
        <LoginForm />
      </View>
    </View>
  );
};

export default Login;
