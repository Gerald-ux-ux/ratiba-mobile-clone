import { GradientHeader } from '@/components/GradientHeader'
import { Button } from '@/components/nativewindui/button'
import { Input } from '@/components/nativewindui/input'
import { Text } from '@/components/nativewindui/Text'
import { OtpInput } from '@/components/ui/otp-input'
import { TouchableOpacity, View } from 'react-native'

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
        <OtpInput label="OTP" />

        <TouchableOpacity className="flex-1 items-end">
          <Text className="text-sm text-primary">Forgot password?</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
