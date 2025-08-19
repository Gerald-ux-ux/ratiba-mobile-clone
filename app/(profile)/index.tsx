import ProfileInfoItem from "@/components/account/profile/profile-info-item";
import ProfileInfoSection from "@/components/account/profile/profile-info-section";
import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import { useAuth } from "@/context/AuthContext";
import { getInitials } from "@/utils/helper";
import { createUserProfileInfo } from "@/utils/profile/profile-helpers";
import { router } from "expo-router";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { user } = useAuth();

  const profileInfoItems = createUserProfileInfo(user);

  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex items-center justify-center mr-4">
            <HeaderTitle fontWeight="bold">Profile</HeaderTitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>
      <ScrollView>
        <View className="p-4">
          <TouchableOpacity
            onPress={() => router.push("/edit")}
            className="my-2 mb-4  w-full items-end flex"
          >
            <Text className="text-primary-500">Edit</Text>
          </TouchableOpacity>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-4">
              <View className="w-20 h-20 rounded-full bg-[#18ACA1] items-center justify-center">
                <Text className="text-white text-3xl font-bold">
                  {getInitials(user?.first_name, user?.last_name)}
                </Text>
              </View>
              <View>
                <Text style={{ fontFamily: "Lexend-Bold" }} className="text-xl">
                  {user?.first_name} {user?.last_name}{" "}
                </Text>
                <Text className="text-gray-500">PHD Doctor</Text>
              </View>
            </View>
          </View>

          <ProfileInfoSection title="Personal Information">
            {profileInfoItems.map((item, index) => (
              <ProfileInfoItem
                key={index}
                label={item.label}
                value={item.value}
                isLast={item.isLast}
                valueClassName={item.valueClassName}
              />
            ))}
          </ProfileInfoSection>
        </View>
      </ScrollView>
    </View>
  );
}
