import { GradientHeader } from '@/components/GradientHeader'
import { Text, View } from 'react-native'

export default function Home() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Log in"
        subtitle="Welcome back, sign in to continue"
        fontWeight="bold"
      />
      <View className="flex-1 items-center justify-center">
        <Text>Hello</Text>
      </View>
    </View>
  )
}
