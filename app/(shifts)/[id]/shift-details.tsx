import ConfirmationModal from "@/components/common/confirmation-modal";
import HeaderDetails from "@/components/common/header-details";
import SwapShiftModal from "@/components/shifts/modals/swap-shift-modal";
import PeopleInShift from "@/components/shifts/people-in-shift";
import ShiftLocationSection from "@/components/shifts/sections/shift-location-section";
import ShiftOverviewSection from "@/components/shifts/sections/shift-overview-section";
import { ShiftMember } from "@/lib/types/shifts";
import { formatTimeRange } from "@/lib/utils/date";
import { differenceInCalendarDays, format } from "date-fns";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function ShiftDetails() {
  const params = useLocalSearchParams();
  const decoded = useMemo(() => {
    try {
      if (typeof params.shift === "string") {
        return JSON.parse(decodeURIComponent(params.shift));
      }
    } catch {}
    return null;
  }, [params.shift]);

  // Check if this is a read-only view
  const isReadOnly = params.isReadOnly === "true";

  const [showPeople, setShowPeople] = useState(false);
  const [showDropModal, setShowDropModal] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);

  // Mock data for shift members
  const shiftMembers: ShiftMember[] = [
    {
      id: "1",
      name: "Jane Doe",
      role: "Doctor on Duty",
    },
    {
      id: "2",
      name: "John Smith",
      role: "Nurse",
    },
    {
      id: "3",
      name: "Sarah Johnson",
      role: "Doctor on Duty",
    },
    {
      id: "4",
      name: "Michael Brown",
      role: "Nurse",
    },
    {
      id: "5",
      name: "Emily Davis",
      role: "Doctor on Duty",
    },
    {
      id: "6",
      name: "David Wilson",
      role: "Nurse",
    },
    {
      id: "7",
      name: "Lisa Anderson",
      role: "Doctor on Duty",
    },
  ];

  if (!decoded) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text>Shift data not provided.</Text>
      </View>
    );
  }

  const longDate = format(new Date(decoded.dateISO), "EEE, do MMM, yyyy");
  const timeRange = formatTimeRange(decoded.startTime, decoded.endTime);
  const daysAway = differenceInCalendarDays(
    new Date(decoded.dateISO),
    new Date()
  );
  const relativeText =
    daysAway === 0
      ? "today"
      : daysAway > 0
      ? `in ${daysAway} days`
      : `${Math.abs(daysAway)} days ago`;

  function handleDropShift() {
    setShowDropModal(true);
  }

  function handleSwapShift() {
    setShowSwapModal(true);
  }

  function handleCheckIn() {
    // TODO: Implement check in functionality
  }

  function handleDropConfirm() {
    setShowDropModal(false);
    // Navigate back to tabs after dropping shift
    router.replace("/(tabs)");
  }

  return (
    <View className="bg-[#F7F9FB] flex-1">
      <HeaderDetails title="Shift's detail" />

      <ScrollView className="flex-1">
        <ShiftOverviewSection
          department={decoded.department}
          timeRange={timeRange}
          longDate={longDate}
          dayType={decoded.dayType}
        />

        <ShiftLocationSection
          title={decoded.title}
          branch={decoded.branch}
          timeRange={timeRange}
          relativeText={relativeText}
          longDate={longDate}
        />

        <PeopleInShift
          people={shiftMembers}
          isExpanded={showPeople}
          onToggle={() => setShowPeople((s) => !s)}
        />

        {!isReadOnly && (
          <Pressable
            accessibilityRole="button"
            className="bg-red-600 px-5 w-11/12 rounded-md py-3 items-center mx-auto"
            onPress={handleDropShift}
          >
            <Text className="text-white text-lg">Drop shift</Text>
          </Pressable>
        )}
      </ScrollView>

      {!isReadOnly && (
        <View className="bg-white p-4 flex-row items-center justify-between gap-4 border-t border-gray-100">
          <View className="flex-row items-center gap-4 mb-3">
            <Pressable
              accessibilityRole="button"
              className="flex-1 bg-primary rounded-md py-4 items-center"
              onPress={handleSwapShift}
            >
              <Text className="text-white">Swap shift</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              className="flex-1 bg-[#E6F2F2] rounded-md py-4 items-center"
              onPress={handleCheckIn}
            >
              <Text className="text-primary">Check in</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Modals */}
      <ConfirmationModal
        visible={showDropModal}
        onClose={() => setShowDropModal(false)}
        onConfirm={handleDropConfirm}
        title="Drop shift"
        message="Are you sure you want to drop this shift?"
        confirmButtonText="Drop shift"
        cancelButtonText="Cancel"
        confirmButtonStyle="bg-red-600"
      />

      <SwapShiftModal
        visible={showSwapModal}
        onClose={() => setShowSwapModal(false)}
        colleagues={shiftMembers}
      />
    </View>
  );
}
