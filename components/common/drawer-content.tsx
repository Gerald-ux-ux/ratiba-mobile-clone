import HomeDrawerMenu from "@/components/home/drawer-menu";
import ShiftsDrawerMenu from "@/components/shifts/drawer-menu";
import { DrawerContentComponentProps } from "@react-navigation/drawer";
import { useSegments } from "expo-router";
import React from "react";

const DrawerContent = (props: DrawerContentComponentProps) => {
  const segments = useSegments();
  const lastSegment = segments[segments.length - 1];

  switch (lastSegment) {
    case "shifts":
      return <ShiftsDrawerMenu {...props} />;
    // case "chats":
    //   return <ChatsDrawerMenu {...props} />;
    default:
      // Default to Home/Base drawer menu for "(tabs)" and other routes
      return <HomeDrawerMenu {...props} />;
  }
};

export default DrawerContent;
