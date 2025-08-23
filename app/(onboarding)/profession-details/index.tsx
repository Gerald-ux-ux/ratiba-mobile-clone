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
import IndustrySelectionForm from "@/components/onboarding/industry-selection-form";
import React, { useState } from "react";
import { Pressable, View } from "react-native";

const ProfessionDetails = () => {
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <GradientHeader>
        <HeaderRow className="pb-12 pt-2">
          <HeaderCenter className="px-4">
            <HeaderOnboardingStep step={2} totalSteps={2} fontWeight="bold" />
            <HeaderTitle fontWeight="bold">One last step</HeaderTitle>
            <HeaderSubtitle>
              Tell us more about your work so we can personalise your profile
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

      <IndustrySelectionForm />
    </View>
  );
};

export default ProfessionDetails;
