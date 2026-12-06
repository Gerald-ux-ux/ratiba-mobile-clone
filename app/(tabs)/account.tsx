import {
  GradientHeader,
  HeaderProfile,
  HeaderProfileAction,
  HeaderProfileAvatar,
  HeaderProfileEmail,
  HeaderProfileName,
} from "@/components/GradientHeader";
import { Sheet, useSheetRef } from "@/components/nativewindui/Sheet";
import BottomSheetContent from "@/components/tabs/account/bottom-sheet-content";
import { useAuth } from "@/context/AuthContext";
import { getInitials } from "@/utils/helper";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeftOnRectangleIcon,
  BanknotesIcon,
  ChevronRightIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  LockClosedIcon,
  UserIcon,
} from "react-native-heroicons/outline";

const accountPages = [
  {
    name: "Profile",
    route: "/(profile)",
    icon: UserIcon,
  },
  {
    name: "Documents",
    route: "/(profile)/documents",
    icon: DocumentTextIcon,
  },
  {
    name: "Organizations",
    route: "/(profile)/organizations",
    icon: GlobeAltIcon,
  },
  {
    name: "Records",
    route: "/(profile)/records",
    icon: ClipboardDocumentListIcon,
  },
  {
    name: "Privacy & Security",
    route: "/(profile)/privacy-security",
    icon: LockClosedIcon,
  },
  {
    name: "Timesheet",
    route: "/(profile)/timesheet",
    icon: ClockIcon,
  },
  {
    name: "Earnings",
    route: "/(profile)/earnings",
    icon: BanknotesIcon,
  },
] as const;
export default function Account() {
  const { user, doLogout } = useAuth();
  const bottomSheetModalRef = useSheetRef();

  return (
    <View className="bg-[#F7F9FB] flex-1 ">
      <GradientHeader>
        <HeaderProfile>
          <HeaderProfileAvatar
            initials={getInitials(user?.first_name, user?.last_name)}
            fontWeight="medium"
          />
          <HeaderProfileName
            name={`${user?.first_name} ${user?.last_name}`}
            fontWeight="medium"
          />
          <HeaderProfileEmail email={user?.email || ""} fontWeight="medium" />
          <HeaderProfileAction
            label="Switch Profile"
            onPress={() => bottomSheetModalRef.current?.present()}
          />
        </HeaderProfile>
      </GradientHeader>
      <SafeAreaView edges={["bottom"]} className="flex-1 ">
        <FlatList
          data={accountPages}
          keyExtractor={(item) => item.name}
          ItemSeparatorComponent={() => (
            <View className="h-[1px] bg-gray-200" />
          )}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                router.push(item.route);
              }}
            >
              <View className="flex-row  items-center justify-between px-6 py-4  bg-white">
                <View className="flex-row items-center">
                  <item.icon size={24} color="#17937D" />
                  <Text className="ml-4 text-base">{item.name}</Text>
                </View>
                <ChevronRightIcon size={20} color="#A6A6A6" />
              </View>
            </TouchableOpacity>
          )}
          ListFooterComponent={() => (
            <TouchableOpacity onPress={doLogout} className="mt-4">
              <View className="flex-row items-center justify-between px-6 py-4 bg-white">
                <View className="flex-row items-center">
                  <ArrowLeftOnRectangleIcon size={24} color="red" />
                  <Text className="ml-4 text-base text-red-600">Logout</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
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
    </View>
  );
}
