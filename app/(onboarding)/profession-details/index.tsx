import { GradientHeader } from '@/components/GradientHeader';
import CloseIcon from '@/components/icons/CloseIcon';
import ExitModal from '@/components/onboarding/ExitModal';
import IndustrySelectionForm from '@/components/onboarding/industry-selection-form';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

const ProfessionDetails = () => {
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="One last step"
        subtitle="Tell us more about your work so we can personalise your profile"
        fontWeight="bold"
        rightAction={
          <Pressable
            className="p-2 rounded-full bg-white"
            onPress={() => {
              setIsExitModalOpen(true);
            }}
          >
            <CloseIcon />
          </Pressable>
        }
        onboarding={{
          step: 2,
          totalSteps: 2,
        }}
      />

      {isExitModalOpen && (
        <ExitModal isOpen={isExitModalOpen} toggleModal={setIsExitModalOpen} />
      )}

      <IndustrySelectionForm />
    </View>
  );
};

export default ProfessionDetails;
