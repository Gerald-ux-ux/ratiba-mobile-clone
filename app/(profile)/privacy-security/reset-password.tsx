import ResetPasswordForm from "@/components/account/privacy-security/reset-password-form";
import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import React from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function ResetPassword() {
  const headerHeight = 100; // Approximate header height
  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex items-center justify-center mr-4">
            <HeaderTitle fontWeight="bold">Reset Password</HeaderTitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
        keyboardVerticalOffset={headerHeight}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1 p-4">
            <ResetPasswordForm />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </View>
  );
}
