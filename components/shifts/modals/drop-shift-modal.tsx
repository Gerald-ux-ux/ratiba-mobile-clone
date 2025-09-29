import { Button } from "@/components/nativewindui/button";
import { Text } from "@/components/nativewindui/Text";
import { BlurView } from "expo-blur";
import React from "react";
import { Modal, View } from "react-native";

interface DropShiftModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DropShiftModal({
  visible,
  onClose,
  onConfirm,
}: DropShiftModalProps) {
  return (
    <Modal transparent visible={visible} onRequestClose={onClose}>
      <View className="flex-1 w-full h-full items-center justify-center bg-black/50">
        <BlurView
          intensity={20}
          className="flex-1 w-full h-full items-center justify-center"
        >
          <View className="bg-white p-6 rounded-lg w-[90%]">
            <View className="flex flex-col gap-y-4">
              <Text fontWeight="Medium" className="text-lg">
                Drop shift
              </Text>
              <Text fontWeight="Light" className="text-sm text-[#666]">
                Are you sure you want to drop this shift?
              </Text>
              <View className="flex gap-x-2 justify-end flex-row">
                <Button
                  className="bg-tertiary"
                  onPress={onClose}
                  variant="plain"
                >
                  <Text className="text-primary">Dismiss</Text>
                </Button>
                <Button className="bg-red-600" onPress={onConfirm}>
                  <Text className="text-white">Drop shift</Text>
                </Button>
              </View>
            </View>
          </View>
        </BlurView>
      </View>
    </Modal>
  );
}
