import ConfirmationModal from "@/components/common/confirmation-modal";
import HeaderDetails from "@/components/common/header-details";
import { Button } from "@/components/nativewindui/button";
import { Text } from "@/components/nativewindui/Text";
import { ShiftItem } from "@/lib/types/shifts";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, View } from "react-native";

export default function SwapReviewScreen() {
  const params = useLocalSearchParams<{
    colleagueId: string;
    colleagueName: string;
    colleagueRole: string;
    shiftId: string;
    shiftData: string;
  }>();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);

  // Parse shift data
  const selectedShift: ShiftItem = params.shiftData
    ? JSON.parse(params.shiftData)
    : null;

  const handleSubmit = () => {
    setShowConfirmationModal(true);
  };

  const handleConfirmSubmit = async () => {
    setShowConfirmationModal(false);
    setIsSubmitting(true);
    // TODO: Implement actual swap request submission
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call

    // Navigate back to tabs after successful submission
    router.replace("/(tabs)");
  };

  const formatDate = (dateISO: string) => {
    return new Date(dateISO).toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <View className="bg-[#F7F9FB] flex-1">
      <HeaderDetails title="Review swap shift" />

      <ScrollView className="flex-1">
        {/* Swapping your shift */}
        <View className="bg-white p-4 rounded-lg mb-4">
          <Text className="text-black text-sm mb-4">Swapping your shift</Text>

          <View className="flex-row items-center gap-3 mb-4">
            <View className="w-12 h-12 bg-orange-500 rounded-full items-center justify-center">
              <Text className="text-white text-lg font-bold">E</Text>
            </View>
            <View className="flex-1">
              <Text
                className="text-base"
                style={{ fontFamily: "Lexend-SemiBold" }}
              >
                Elizabeth Doe
              </Text>
              <Text className="text-gray-500 text-sm">Doctor Strange</Text>
            </View>
          </View>

          <View className="border border-gray-200  p-3 rounded-lg">
            <View className="flex-row items-center gap-2 mb-2">
              <Text
                className="text-base"
                style={{ fontFamily: "Lexend-SemiBold" }}
              >
                Emergency Dept
              </Text>
              <View className="px-2 py-1 rounded-full bg-amber-100">
                <Text className="text-amber-700 text-xs">Full Day</Text>
              </View>
            </View>
            <Text
              className="text-lg mb-1"
              style={{ fontFamily: "Lexend-SemiBold" }}
            >
              8:00AM - 4:00PM
            </Text>
            <Text className="text-gray-500 text-sm mb-1">
              {formatDate("2023-04-12")}
            </Text>
            <Text className="text-gray-500 text-sm">The Nairobi Hospital</Text>
            <View className="flex-row items-center gap-1 mt-2">
              <Text className="text-gray-500 text-sm">12 others</Text>
            </View>
          </View>
        </View>

        {/* with colleague's shift */}
        <View className="bg-white p-4 rounded-lg">
          <Text className="text-black text-sm mb-4">
            With {params.colleagueName}&apos;s Shift
          </Text>

          <View className="flex-row items-center gap-3 mb-4">
            <View className="w-12 h-12 bg-orange-500 rounded-full items-center justify-center">
              <Text className="text-white text-lg font-bold">
                {params.colleagueName?.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View className="flex-1">
              <Text
                className="text-base"
                style={{ fontFamily: "Lexend-SemiBold" }}
              >
                {params.colleagueName}
              </Text>
              <Text className="text-gray-500 text-sm">
                {params.colleagueRole}
              </Text>
            </View>
          </View>

          {selectedShift && (
            <View className="border border-gray-200 p-3 rounded-lg">
              <View className="flex-row items-center gap-2 mb-2">
                <Text
                  className="text-base"
                  style={{ fontFamily: "Lexend-SemiBold" }}
                >
                  {selectedShift.department}
                </Text>
                <View className="px-2 py-1 rounded-full bg-amber-100">
                  <Text className="text-amber-700 text-xs">
                    {selectedShift.dayType}
                  </Text>
                </View>
              </View>
              <Text
                className="text-lg mb-1"
                style={{ fontFamily: "Lexend-SemiBold" }}
              >
                {selectedShift.startTime} - {selectedShift.endTime}
              </Text>
              <Text className="text-gray-500 text-sm mb-1">
                {formatDate(selectedShift.dateISO)}
              </Text>
              <Text className="text-gray-500 text-sm">
                {selectedShift.title}
              </Text>
              <View className="flex-row items-center gap-1 mt-2">
                <Text className="text-gray-500 text-sm">
                  {selectedShift.shiftMembersCount} others
                </Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      <View className="bg-white p-4 border-t border-gray-100">
        <Button
          className="mb-4 rounded-lg"
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          <Text className="text-white ">
            {isSubmitting ? "Submitting..." : "Submit request"}
          </Text>
        </Button>
      </View>

      {/* Confirmation Modal */}
      <ConfirmationModal
        visible={showConfirmationModal}
        onClose={() => setShowConfirmationModal(false)}
        onConfirm={handleConfirmSubmit}
        title="Swap shift request"
        message={`Are you sure you want to submit this Swap Shift request to ${params.colleagueName}?`}
        confirmButtonText="Submit"
        cancelButtonText="Cancel"
        confirmButtonStyle="bg-primary"
      />
    </View>
  );
}
