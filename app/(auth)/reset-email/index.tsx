import { ForgotPassword } from '@/components/auth/forgot-password';
import { GradientHeader } from '@/components/GradientHeader';
import React from 'react';
import { View } from 'react-native';

export default function index() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Forgot password"
        subtitle="Enter your email to reset your password"
        fontWeight="bold"
      />
      <ForgotPassword />
    </View>
  );
}
