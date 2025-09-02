import {
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
} from "@/components/GradientHeader";
import { useAuth } from "@/context/AuthContext";
import { DrawerActions } from "@react-navigation/native";
import { format } from "date-fns";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "expo-router";
import React from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Bars3Icon } from "react-native-heroicons/outline";

const HomeGradientHeader = () => {
  const navigation = useNavigation();
  const { user } = useAuth();

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <LinearGradient
      colors={["#0F7E76", "#107E76", "#C6D47A"]}
      locations={[0, 0.55, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className=""
      style={{
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        overflow: "hidden",
      }}
    >
      {/* Radial highlight clipped by the rounded bottom */}
      <View className="absolute right-[-40px] bottom-[-80px] h-[260px] w-[280px] rounded-full bg-[#77B78D]/30" />
      {/* Subtle  overlay */}
      <LinearGradient
        colors={["rgba(0,0,0,0.10)", "rgba(0,0,0,0.00)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 0.6 }}
        className="absolute inset-0"
      />
      <SafeAreaView className="">
        <View className=" ios:mt-4 flex gap-8">
          <HeaderRow className=" items-center flex gap-4 ">
            <HeaderLeft className="">
              <TouchableOpacity onPress={openDrawer}>
                <Bars3Icon color="white" size={44} />
              </TouchableOpacity>
            </HeaderLeft>
            <HeaderCenter className="flex gap-1">
              <HeaderTitle
                className="text-[#9FCBC8] text-sm"
                fontWeight="medium"
              >
                {format(new Date(), "eee, d MMM")}
              </HeaderTitle>
              <HeaderSubtitle className="text-base font-semibold">
                Good morning, {user?.first_name}
              </HeaderSubtitle>
            </HeaderCenter>
          </HeaderRow>
          <View className="px-6 pb-4  mb-4">
            <LinearGradient
              colors={["rgba(255,255,255,0.20)", "rgba(255,255,255,0.12)"]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{
                borderRadius: 10,
              }}
            >
              <View className="p-2">
                <View className="flex-row items-center">
                  <View className="bg-[#D5F0EE] px-2 py-1 rounded-lg">
                    <Text className="text-primary text-3xl font-extrabold">
                      12
                    </Text>
                  </View>
                  <Text className="text-white ml-3 flex-1 texl-lg">
                    Shifts booked for this week
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default HomeGradientHeader;
