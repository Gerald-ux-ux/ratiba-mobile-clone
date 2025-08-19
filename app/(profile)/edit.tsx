import EditProfileForm from "@/components/account/profile/edit-profile-formt";
import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import React from "react";
import { ScrollView, View } from "react-native";

export default function Edit() {
  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex items-center justify-center">
            <HeaderTitle fontWeight="bold">Edit Profile</HeaderTitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>
      <ScrollView className="flex-1">
        <View className="p-6">
          <EditProfileForm />
        </View>
      </ScrollView>
    </View>
  );
}
