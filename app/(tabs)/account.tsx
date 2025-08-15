import { GradientHeader } from "@/components/GradientHeader";
import { Sheet, useSheetRef } from "@/components/nativewindui/Sheet";
import BottomSheetContent from "@/components/tabs/account/bottom-sheet-content";
import { useAuth } from "@/context/AuthContext";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import { SafeAreaView, View } from "react-native";

export default function Account() {
  const { user } = useAuth();
  const bottomSheetModalRef = useSheetRef();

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
            handlePress: () => bottomSheetModalRef.current?.present(),
          },
        }}
      />
      <SafeAreaView className="">
        <Sheet
          backgroundStyle={{ backgroundColor: "white" }}
          ref={bottomSheetModalRef}
          snapPoints={[500]}
        >
          <BottomSheetView className="flex-1 items-center justify-center pb-8 ">
            <BottomSheetContent
              onClose={() => bottomSheetModalRef.current?.dismiss()}
            />
          </BottomSheetView>
        </Sheet>
      </SafeAreaView>
    </View>
  );
}
