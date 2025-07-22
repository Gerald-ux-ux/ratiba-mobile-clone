import { Button } from "@/components/nativewindui/button";
import { Text } from "@/components/nativewindui/Text";
import { Link } from "expo-router";
import { Modal, View } from "react-native";

import React from "react";

type Props = {
  isOpen: boolean;
  toggleModal: (isExitModalOpen: boolean) => void;
};

const ExitModal = ({ isOpen, toggleModal }: Props) => {
  return (
    <Modal className="bg-red-100" transparent visible={isOpen}>
      <View className=" flex-1 items-center justify-center ">
        <View className="bg-white p-4 rounded-lg border border-[#dadada] gap-4 w-[90%]">
          <Text fontWeight="Medium" className="text-lg">
            Are you sure you want to exit?
          </Text>
          <Text fontWeight="Light" className="text-sm text-[#666]">
            Are you sure you want to exit your account creation process? all
            your progress will be lost.
          </Text>
          <View className="flex flex-row gap-3 justify-end">
            <Button
              onPress={() => {
                toggleModal(false);
              }}
              className="w-[100px] bg-[#16ACA124]"
            >
              <Text className="text-primary">Stay here</Text>
            </Button>
            <Link href="/" asChild>
              <Button className=" bg-[#16ACA1]">
                <Text className="text-white">Yes, exit process</Text>
              </Button>
            </Link>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ExitModal;
