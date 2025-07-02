import CustomBtn from "@/components/common/custom-btn";
import { GradientHeader } from "@/components/GradientHeader";
import { Link, router } from "expo-router";
import { View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Log in"
        subtitle="Welcome back, sign in to continue"
        fontWeight="bold"
      />

      <View className="flex-1 p-4 gap-4">
        <Link href={"/login" as any} asChild>
          <CustomBtn>Login</CustomBtn>
        </Link>
        <CustomBtn onPress={() => router.push("/(auth)/reset-email" as any)}>
          Reset email
        </CustomBtn>
        <CustomBtn onPress={() => router.push("/(auth)/reset-password" as any)}>
          Reset password
        </CustomBtn>
      </View>
    </View>
  );
}
