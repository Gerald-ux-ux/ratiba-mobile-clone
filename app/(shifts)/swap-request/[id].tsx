import HeaderDetails from "@/components/common/header-details";
import PeopleInShift from "@/components/shifts/people-in-shift";
import ShiftLocationSection from "@/components/shifts/sections/shift-location-section";
import ShiftOverviewSection from "@/components/shifts/sections/shift-overview-section";
import { ShiftItem, ShiftMember } from "@/lib/types/shifts";
import { formatTimeRange } from "@/lib/utils/date";
import { differenceInCalendarDays, format } from "date-fns";
import { BlurView } from "expo-blur";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

interface SwapRequest {
  id: string;
  requester: {
    name: string;
    role: string;
    profileImage?: string;
  };
  shift: ShiftItem;
  status: "pending" | "accepted" | "rejected";
  reason?: string;
}

export default function SwapRequestDetailScreen() {
  const [showPeople, setShowPeople] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  const params = useLocalSearchParams<{
    id: string;
    requestData: string;
  }>();

  const request: SwapRequest = useMemo(() => {
    try {
      if (params.requestData) {
        return JSON.parse(params.requestData);
      }
    } catch {}
    return null;
  }, [params.requestData]);

  if (!request) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text>Request data not found.</Text>
        <Text>Params: {JSON.stringify(params)}</Text>
      </View>
    );
  }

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

  const longDate = format(new Date(request.shift.dateISO), "EEE, do MMM, yyyy");
  const timeRange = formatTimeRange(
    request.shift.startTime,
    request.shift.endTime
  );
  const daysAway = differenceInCalendarDays(
    new Date(request.shift.dateISO),
    new Date()
  );
  const relativeText =
    daysAway === 0
      ? "today"
      : daysAway > 0
      ? `in ${daysAway} days`
      : `${Math.abs(daysAway)} days ago`;

  function handleReject() {
    setShowRejectModal(true);
  }

  function handleAccept() {
    // TODO: Implement accept functionality
    router.replace("/(shifts)/pending-shifts");
  }

  function handleRejectConfirm() {
    setShowRejectModal(false);
    // TODO: Implement reject functionality with reason
    console.log("Rejection reason:", rejectionReason);
    router.replace("/(shifts)/rejected-shifts");
  }

  function handleRejectCancel() {
    setShowRejectModal(false);
    setRejectionReason("");
  }

  return (
    <View className="bg-[#F7F9FB] flex-1">
      <HeaderDetails title="Shift's details" />

      <ScrollView className="flex-1">
        {/* Profile Section */}
        <View className="bg-white p-4 mb-0.5">
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 bg-orange-500 rounded-full items-center justify-center">
              <Text className="text-white text-lg font-bold">
                {request.requester.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View className="flex-1">
              <Text
                className="text-lg"
                style={{ fontFamily: "Lexend-SemiBold" }}
              >
                {request.requester.name}
              </Text>
              <Text className="text-gray-500 text-sm">
                {request.requester.role}
              </Text>
            </View>
          </View>
        </View>

        <ShiftOverviewSection
          department={request.shift.department}
          timeRange={timeRange}
          longDate={longDate}
          dayType={request.shift.dayType}
        />

        <ShiftLocationSection
          title={request.shift.title}
          branch={request.shift.branch}
          timeRange={timeRange}
          relativeText={relativeText}
          longDate={longDate}
        />

        <PeopleInShift
          people={shiftMembers}
          isExpanded={showPeople}
          onToggle={() => setShowPeople((s) => !s)}
        />
      </ScrollView>

      <View className="bg-white p-4 flex-row items-center justify-center gap-4 border-t border-gray-100">
        <View className="flex-row items-center mb-4 gap-4">
          <Pressable
            accessibilityRole="button"
            className="bg-red-600 rounded-md w-40 py-2 px-4 items-center"
            onPress={handleReject}
          >
            <Text
              className="text-white text-lg"
              style={{ fontFamily: "Lexend-SemiBold" }}
            >
              Reject
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            className="bg-primary rounded-md w-40 py-2 px-4 items-center"
            onPress={handleAccept}
          >
            <Text
              className="text-white text-lg"
              style={{ fontFamily: "Lexend-SemiBold" }}
            >
              Accept
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Rejection Modal */}
      <Modal
        transparent
        visible={showRejectModal}
        onRequestClose={handleRejectCancel}
      >
        <View className="flex-1 w-full h-full items-center justify-center bg-black/50">
          <BlurView
            intensity={20}
            className="flex-1 w-full h-full items-center justify-center"
          >
            <View className="bg-white p-6 rounded-lg w-[90%]">
              <View className="flex flex-col gap-y-4">
                <Text
                  className="text-lg"
                  style={{ fontFamily: "Lexend-SemiBold" }}
                >
                  Reject Swap Shift
                </Text>
                <Text className="text-sm text-[#666]">
                  Are you sure you want to reject this swap shift?
                </Text>

                <TextInput
                  style={{ fontFamily: "Lexend-Light" }}
                  className="border border-gray-200 rounded-lg p-3 text-base min-h-[100px]"
                  placeholder="Enter reason"
                  placeholderTextColor="#999"
                  value={rejectionReason}
                  onChangeText={setRejectionReason}
                  multiline
                  textAlignVertical="top"
                />

                <View className="flex gap-x-2 justify-end flex-row">
                  <Pressable
                    className="bg-tertiary px-4 py-2 rounded-md"
                    onPress={handleRejectCancel}
                  >
                    <Text
                      className="text-primary"
                      style={{ fontFamily: "Lexend-SemiBold" }}
                    >
                      Cancel
                    </Text>
                  </Pressable>
                  <Pressable
                    className="bg-red-600 px-4 py-2 rounded-md"
                    onPress={handleRejectConfirm}
                  >
                    <Text
                      className="text-white"
                      style={{ fontFamily: "Lexend-SemiBold" }}
                    >
                      Reject
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </BlurView>
        </View>
      </Modal>
    </View>
  );
}
