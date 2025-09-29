import { baseMenuItems } from "@/constants/drawer-menus";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { router } from "expo-router";
import React from "react";
import { View } from "react-native";
import DrawerHeader from "../common/drawer-header";

const HomeDrawerMenu = (props: DrawerContentComponentProps) => {
  return (
    <View className="flex-1 bg-[#F7F9FB]">
      <DrawerContentScrollView {...props}>
        <DrawerHeader />
        {baseMenuItems.map((item) => (
          <DrawerItem
            key={item.label}
            label={item.label}
            labelStyle={{ color: "#111111" }}
            style={{
              borderBottomWidth: 1,
              borderBottomColor: "#F7F9FB",
              marginLeft: 0,
              marginRight: 0,
              borderRadius: 0,
            }}
            icon={({ size }) => (
              <item.icon color="#111111" width={18} height={18} />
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

export default HomeDrawerMenu;
