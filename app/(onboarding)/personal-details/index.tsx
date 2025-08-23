import {
  GradientHeader,
  HeaderCenter,
  HeaderOnboardingStep,
  HeaderRight,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
} from "@/components/GradientHeader";
import CloseIcon from "@/components/icons/CloseIcon";
import ExitModal from "@/components/onboarding/ExitModal";
import BasicDetailsForm from "@/components/onboarding/basic-details-form";
import React, { useState } from "react";
import { Pressable, View } from "react-native";

const PersonalDetails = () => {
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <GradientHeader className="">
        <HeaderRow className="py-6">
          <HeaderCenter className="px-4">
            <HeaderOnboardingStep step={1} totalSteps={2} />
            <HeaderTitle fontWeight="bold">Basic details</HeaderTitle>
            <HeaderSubtitle>
              Tell us more about yourself so we can personalize your profile
            </HeaderSubtitle>
          </HeaderCenter>
          <HeaderRight>
            <Pressable
              className="p-1 rounded-full bg-white"
              onPress={() => {
                setIsExitModalOpen(true);
              }}
            >
              <CloseIcon />
            </Pressable>
          </HeaderRight>
        </HeaderRow>
      </GradientHeader>

      {isExitModalOpen && (
        <ExitModal isOpen={isExitModalOpen} toggleModal={setIsExitModalOpen} />
      )}

      <BasicDetailsForm />
    </View>
  );
};

export default PersonalDetails;
