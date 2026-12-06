import CustomBtn from "@/components/common/custom-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
} from "@/components/GradientHeader";
import { Text } from "@/components/nativewindui/Text";
import { useOnboardingStore } from "@/store/onboarding";
import { router } from "expo-router";
import React from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  BriefcaseIcon,
  CalendarIcon,
  HashtagIcon,
  MapPinIcon,
  StarIcon,
  UserIcon,
} from "react-native-heroicons/outline";

const OnboardingComplete = () => {
  const { formData, resetOnboarding } = useOnboardingStore();

  const handleGoHome = () => {
    resetOnboarding();
    router.replace("/(tabs)");
  };

  const infoItems = [
    {
      icon: HashtagIcon,
      label: "National ID",
      value: formData.basicDetails.nationalIdNumber,
      show: !!formData.basicDetails.nationalIdNumber,
    },
    {
      icon: CalendarIcon,
      label: "Date of Birth",
      value: formData.basicDetails.dateOfBirth
        ? new Date(formData.basicDetails.dateOfBirth).toLocaleDateString()
        : null,
      show: !!formData.basicDetails.dateOfBirth,
    },
    {
      icon: MapPinIcon,
      label: "Location",
      value: formData.basicDetails.location.address,
      show: !!formData.basicDetails.location.address,
    },
    {
      icon: BriefcaseIcon,
      label: "Industry",
      value: formData.industrySelection.industry.name,
      show: !!formData.industrySelection.industry.name,
    },
    {
      icon: UserIcon,
      label: "Profession Type",
      value: formData.industrySelection.professionType.name,
      show: !!formData.industrySelection.professionType.name,
    },
    {
      icon: UserIcon,
      label: "Medical Personnel",
      value: formData.industrySelection.medicalPersonnel.name,
      show: !!formData.industrySelection.medicalPersonnel.name,
    },
    {
      icon: StarIcon,
      label: "Specialty",
      value: formData.industrySelection.specialty.name,
      show: !!formData.industrySelection.specialty.name,
    },
    {
      icon: StarIcon,
      label: "Sub-specialty",
      value: formData.industrySelection.subSpecialty.name,
      show: !!formData.industrySelection.subSpecialty.name,
    },
    {
      icon: HashtagIcon,
      label: "Registration Number",
      value: formData.industrySelection.registrationNumber,
      show: !!formData.industrySelection.registrationNumber,
    },
  ].filter((item) => item.show);

  return (
    <SafeAreaView edges={["bottom"]} className="flex-1 bg-white">
      <GradientHeader>
        <HeaderRow className="py-6">
          <HeaderCenter className="px-4">
            <HeaderTitle fontWeight="bold">Industry Setup Complete</HeaderTitle>
            <HeaderSubtitle>
              Your profile has been successfully configured, please review your
              details below
            </HeaderSubtitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>

      <ScrollView className="flex-1 mb-8 px-4 ">
        <View className="w-full my-6">
          <View className="bg-white  overflow-hidden">
            <View className="">
              <View className="gap-4">
                {infoItems.map((item, index) => (
                  <View
                    key={index}
                    className="flex-row items-center gap-4 p-3 bg-gray-50 rounded-xl"
                  >
                    <View className="w-10 h-10 bg-[#e6f2f0] rounded-lg items-center justify-center flex-shrink-0">
                      <item.icon size={18} color="#179189" />
                    </View>
                    <View className="flex-1 min-w-0">
                      <Text className="text-sm font-medium text-gray-500 mb-1">
                        {item.label}
                      </Text>
                      <Text className="text-gray-900 font-semibold truncate">
                        {item.value}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>

        <View className="items-center mb-8">
          <Text className="text-gray-600 text-center text-sm">
            You are now ready to join an organization. Ask your admin to send
            you an invite to get started.
          </Text>
        </View>

        <View className="items-center w-1/2 mx-auto">
          <CustomBtn onPress={handleGoHome}>
            <Text
              fontWeight="SemiBold"
              className="text-white rounded-lg text-sm"
            >
              Go Home
            </Text>
          </CustomBtn>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OnboardingComplete;
