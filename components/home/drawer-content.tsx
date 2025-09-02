import { useAuth } from "@/context/AuthContext";
import { getInitials } from "@/utils/helper";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { router } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import {
  ClipboardDocumentCheckIcon,
  DocumentDuplicateIcon,
  XMarkIcon,
} from "react-native-heroicons/outline";

const menuItems = [
  {
    label: "My records",
    icon: ClipboardDocumentCheckIcon,
    route: "/(profile)/records",
  },

  //Create Swapped shifts route
  {
    label: "Swapped shifts",
    icon: DocumentDuplicateIcon,
    route: "/(profile)/records",
  },

  //Create Cancelled route
  { label: "Cancelled", icon: XMarkIcon, route: "/(profile)/records" },
];

const DrawerContent = (props: any) => {
  const { user } = useAuth();
  return (
    <View className="bg-white  flex-1">
      <DrawerContentScrollView {...props}>
        <View className="p-6">
          <View className="flex-row items-center">
            <View className="w-16 h-16 rounded-full bg-primary items-center justify-center">
              <Text className="text-white text-2xl font-bold">
                {getInitials(user?.first_name, user?.last_name)}
              </Text>
            </View>
            <View className="ml-4">
              <Text className="text-lg font-bold">
                {user?.first_name} {user?.last_name}
              </Text>
              <Text className="text-gray-500">PHD, Doctor</Text>
            </View>
          </View>
        </View>

        {menuItems.map((item) => (
          <DrawerItem
            key={item.label}
            label={item.label}
            labelStyle={{ color: "#111111" }}
            activeTintColor={"#0D7377"}
            style={{
              borderBottomWidth: 1,
              borderBottomColor: "#E0E0E0",
              marginLeft: 0,
              marginRight: 0,
              borderRadius: 0,
            }}
            inactiveTintColor={"#0D7377"}
            icon={({ size }) => (
              <item.icon color="#111111" width={size} height={size} />
            )}
            onPress={() => {
              router.push(item.route as any);
              props.navigation.closeDrawer();
            }}
          />
        ))}
      </DrawerContentScrollView>
    </View>
  );
};

export default DrawerContent;
