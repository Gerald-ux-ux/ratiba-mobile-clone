import { baseShiftsMenuItems, shiftsMenuItems } from "@/constants/drawer-menus";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { router } from "expo-router";
import React from "react";
import { View } from "react-native";
import DrawerHeader from "../common/drawer-header";

const ShiftsDrawerMenu = (props: DrawerContentComponentProps) => {
  return (
    <View className="flex-1 bg-[#F7F9FB]">
      <DrawerContentScrollView {...props}>
        <DrawerHeader />

        <View className="flex flex-col gap-24">
          {/* Shift specific items */}
          <View className=" ">
            {shiftsMenuItems.map((item) => (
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
                  if (item.action) {
                    item.action();
                  }
                  props.navigation.closeDrawer();
                }}
              />
            ))}
          </View>

          {/* Separator and Base items */}
          <View className="">
            {baseShiftsMenuItems.map((item) => (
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
          </View>
        </View>
      </DrawerContentScrollView>
    </View>
  );
};

export default ShiftsDrawerMenu;
