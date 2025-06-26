import { GradientHeader } from '@/components/GradientHeader'
import { Text } from '@/components/components/nativewindui/Text'
import { TouchableOpacity, View } from 'react-native'

export default function Home() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Log in"
        subtitle="Welcome back, sign in to continue"
        fontWeight="bold"
      />
      <View className="flex-1  items-center justify-center">
        <Text variant="callout" className="text-black">
          Hello, world! I am using Lexend font with monkey
        </Text>
        <TouchableOpacity
          className="mt-4 px-4 py-2 border border-gray-300 rounded-lg"
          onPress={() => console.log('Button pressed')}
        >
          <Text className="text-gray-700">ButtonComponent test</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
