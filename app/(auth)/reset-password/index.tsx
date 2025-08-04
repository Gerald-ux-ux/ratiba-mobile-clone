import { GradientHeader } from '@/components/GradientHeader';
import ResetPassword from '@/components/auth/reset-password';
import { View } from 'react-native';

export default function index() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Reset password"
        subtitle="Create your new password"
        fontWeight="bold"
      />
      <View className="mt-4 p-4">
        <ResetPassword />
      </View>
    </View>
  );
}
