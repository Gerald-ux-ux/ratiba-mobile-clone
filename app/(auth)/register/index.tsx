import RegisterForm from "@/components/auth/register-form";
import {
  GradientHeader,
  HeaderCenter,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
} from "@/components/GradientHeader";
import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

type Props = {};

const Register = (props: Props) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "padding"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      className="flex-1 bg-white"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1">
          <GradientHeader>
            <HeaderRow className="py-6">
              <HeaderCenter className="px-4">
                <HeaderTitle fontWeight="bold" className="">
                  Create account
                </HeaderTitle>
                <HeaderSubtitle className="">
                  Enter your information to get your account ready
                </HeaderSubtitle>
              </HeaderCenter>
            </HeaderRow>
          </GradientHeader>
          <View className="flex-1 p-6">
            <RegisterForm />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Register;
