import { GradientHeader } from '@/components/GradientHeader';
import CloseIcon from '@/components/icons/CloseIcon';
import ExitModal from '@/components/onboarding/ExitModal';
import BasicDetailsForm from '@/components/onboarding/basic-details-form';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

const PersonalDetails = () => {
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Basic details"
        subtitle="Tell us more about yourself so we can personalize your profile"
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
          step: 1,
          totalSteps: 2,
        }}
      />

      {isExitModalOpen && (
        <ExitModal isOpen={isExitModalOpen} toggleModal={setIsExitModalOpen} />
      )}

      <BasicDetailsForm />
    </View>
  );
};

export default PersonalDetails;
