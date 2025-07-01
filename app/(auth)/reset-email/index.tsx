import { ForgotPassword } from '@/components/auth/forgot-password'
import { GradientHeader } from '@/components/GradientHeader'
import React from 'react'
import { View } from 'react-native'

export default function index() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Log in"
        subtitle="Welcome back, sign in to continue"
        fontWeight="bold"
      />
      <ForgotPassword />
    </View>
  )
}
