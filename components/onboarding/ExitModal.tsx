import { Button } from "@/components/nativewindui/button";
import { Text } from "@/components/nativewindui/Text";
import { BlurView } from "expo-blur";
import { Link } from "expo-router";
import { Modal, View } from "react-native";

import React from "react";

type Props = {
  isOpen: boolean;
  toggleModal: (isExitModalOpen: boolean) => void;
};

const ExitModal = ({ isOpen, toggleModal }: Props) => {
  return (
    <Modal
      transparent
      visible={isOpen}
      onRequestClose={() => toggleModal(false)}
    >
      <View className="flex-1 w-full h-full items-center justify-center bg-black/50">
        <BlurView
          intensity={20}
          className="flex-1 w-full h-full items-center justify-center"
        >
          <View className="bg-white p-6 rounded-lg w-[90%]">
            <View className="flex flex-col gap-y-4">
              <Text fontWeight="Medium" className="text-lg">
                Are you sure you want to exit?
              </Text>
              <Text fontWeight="Light" className="text-sm text-[#666]">
                Are you sure you want to exit your account creation process? all
                your progress will be lost.
              </Text>
              <View className="flex  gap-x-2 justify-end flex-row">
                <Button
                  className="bg-[#DEF3F2] "
                  onPress={() => {
                    toggleModal(false);
                  }}
                  variant="plain"
                >
                  <Text className="text-primary">Stay here</Text>
                </Button>
                <Link href="/" asChild>
                  <Button
                    className=" bg-secondary-secondary"
                    onPress={() => toggleModal(false)}
                  >
                    <Text className="text-white">Yes, exit process</Text>
                  </Button>
                </Link>
              </View>
            </View>
          </View>
        </BlurView>
      </View>
    </Modal>
  );
};

export default ExitModal;
