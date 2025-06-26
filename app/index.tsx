import { Button } from '@/components/components/nativewindui/button'
import { Text } from '@/components/components/nativewindui/Text'
import { GradientHeader } from '@/components/GradientHeader'
import { View } from 'react-native'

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
        <Button variant="primary">
          <Text variant="callout">ButtonComponent test</Text>
        </Button>
      </View>
    </View>
  )
}
