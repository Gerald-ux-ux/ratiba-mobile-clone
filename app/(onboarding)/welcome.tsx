import {
  GradientHeader,
  HeaderCenter,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
} from "@/components/GradientHeader";
import { ProfessionIcon } from "@/components/icons/ProfessionIcon";
import { Button } from "@/components/nativewindui/button";
import { Text } from "@/components/nativewindui/Text";
import { getMonthName, getTodayInfo } from "@/lib/utils";
import { Link } from "expo-router";
import React from "react";
import { View } from "react-native";

const Onboarding = () => {
  return (
    <View className="bg-white flex-1 ">
      <GradientHeader>
        <HeaderRow>
          <HeaderCenter>
            <HeaderTitle>{getMonthName(new Date().getMonth())}</HeaderTitle>
            <HeaderSubtitle>{`${getTodayInfo().dayName}, ${
              getTodayInfo().day
            }`}</HeaderSubtitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>

      <View className=" items-center justify-center p-8">
        <View className="flex items-center justify-center bg-[#EDF5F4] w-[72px] h-[72px] rounded-full mb-6">
          <ProfessionIcon />
        </View>
        <Text fontWeight="Medium" className="text-lg mb-3">
          Add your profession
        </Text>
        <Text className="text-center text-sm text-[#666] mb-6">
          Add your basic details and specify your industry to be invited to an
          organization
        </Text>
        <Link href="/(onboarding)/personal-details" asChild>
          <Button>
            <Text fontWeight="SemiBold" className="text-white text-sm">
              Add profession
            </Text>
          </Button>
        </Link>
        <Link className="mt-4" href="/(tabs)" asChild>
          <Button>
            <Text fontWeight="SemiBold" className="text-white text-sm">
              Go home profession
            </Text>
          </Button>
        </Link>
      </View>
    </View>
  );
};

export default Onboarding;
