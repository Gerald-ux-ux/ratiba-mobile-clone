import { GradientHeader } from "@/components/GradientHeader";
import { useAuth } from "@/context/AuthContext";
import { SafeAreaView, View } from "react-native";

export default function Account() {
  const { user } = useAuth();

  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName || !lastName) return "";
    return `${firstName.charAt(0)}${lastName.charAt(0)}`;
  };

  return (
    <View className="bg-white flex-1 ">
      <GradientHeader
        fontWeight="medium"
        profile={{
          full_name: `${user?.first_name} ${user?.last_name}`,
          initials: getInitials(user?.first_name, user?.last_name),
          email: user?.email,
          action: {
            label: "Switch Profile",
            handlePress: () => console.log("yes"),
          },
        }}
      />
      <SafeAreaView className=""></SafeAreaView>
    </View>
  );
}
