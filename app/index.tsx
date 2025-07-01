import CustomBtn from '@/components/common/custom-btn'
import { GradientHeader } from '@/components/GradientHeader'
import { router } from 'expo-router'
import { Text, View } from 'react-native'

export default function Home() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Log in"
        subtitle="Welcome back, sign in to continue"
        fontWeight="bold"
      />

      <View className="flex-1 p-4">
        <Text>Login page</Text>
        <CustomBtn onPress={() => router.push('/(auth)/reset-email' as any)}>
          Reset email
        </CustomBtn>
        <CustomBtn onPress={() => router.push('/(auth)/reset-password' as any)}>
          Reset password
        </CustomBtn>
      </View>
    </View>
  )
}
