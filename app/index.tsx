import { GradientHeader } from '@/components/GradientHeader'
import { Button, ButtonText } from '@/components/ui/button'
import { Text, View } from 'react-native'

export default function Home() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Log in"
        subtitle="Welcome back, sign in to continue"
        fontWeight="bold"
      />
      <View className="flex-1  items-center justify-center">
        <Text className="">
          Hello, world! I am using Lexend font with monkey
        </Text>
        <Button size="md" variant="outline" action="primary" className="mt-4 ">
          <ButtonText>ButtonComponent test</ButtonText>
        </Button>
      </View>
    </View>
  )
}
