import { GradientHeader } from '@/components/GradientHeader'
import { Button } from '@/components/nativewindui/button'
import { Input } from '@/components/nativewindui/input'
import { Text } from '@/components/nativewindui/Text'
import { View } from 'react-native'
import { OtpInput } from 'react-native-otp-entry'

export default function Home() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Log in"
        subtitle="Welcome back, sign in to continue"
        fontWeight="bold"
      />
      <View className="flex-1 items-start py-4 gap-4 justify-center px-4">
        <Button variant="primary">
          <Text variant="callout">ButtonComponent test</Text>
        </Button>
        <Input
          label="Email"
          placeholder="Enter your email"
          keyboardType="email-address"
          onChangeText={() => {}}
          className="w-full"
        />
        <OtpInput
          numberOfDigits={6}
          onTextChange={(text) => console.log(text)}
          focusColor="red"
        />
      </View>
    </View>
  )
}
