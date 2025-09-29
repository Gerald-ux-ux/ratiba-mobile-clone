import HeaderDetails from "@/components/common/header-details";
import SearchBar from "@/components/common/search-bar";
import UserGroupIcon from "@/components/icons/UserGroupIcon";
import { Text } from "@/components/nativewindui/Text";
import { ShiftItem } from "@/lib/types/shifts";
import { formatTimeRange } from "@/lib/utils/date";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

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

export default function RejectedShifts() {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data for rejected shifts
  const rejectedShifts: SwapRequest[] = useMemo(
    () => [
      {
        id: "1",
        requester: {
          name: "Elizabeth Doe",
          role: "Doctor Strange",
        },
        shift: {
          id: "shift-1",
          dateISO: "2023-04-12",
          title: "The Nairobi Hospital",
          branch: "Main Branch",
          department: "Emergency Dept",
          startTime: "8:00AM",
          endTime: "4:00PM",
          duration: "8h",
          dayType: "Full Day",
          shiftMembersCount: 12,
        },
        status: "rejected",
      },
      {
        id: "2",
        requester: {
          name: "John Smith",
          role: "Nurse",
        },
        shift: {
          id: "shift-2",
          dateISO: "2023-04-14",
          title: "The Nairobi Hospital",
          branch: "Main Branch",
          department: "Emergency Dept",
          startTime: "3:00PM",
          endTime: "8:00PM",
          duration: "5h",
          dayType: "Half Day",
          shiftMembersCount: 8,
        },
        status: "rejected",
      },
      {
        id: "3",
        requester: {
          name: "Sarah Johnson",
          role: "Doctor on Duty",
        },
        shift: {
          id: "shift-3",
          dateISO: "2023-04-16",
          title: "The Nairobi Hospital",
          branch: "Main Branch",
          department: "Emergency Dept",
          startTime: "8:00AM",
          endTime: "4:00PM",
          duration: "8h",
          dayType: "Full Day",
          shiftMembersCount: 12,
        },
        status: "rejected",
      },
    ],
    []
  );

  // Filter shifts based on search query
  const filteredShifts = useMemo(() => {
    if (!searchQuery.trim()) return rejectedShifts;
    return rejectedShifts.filter(
      (request) =>
        request.requester.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        request.shift.department
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        request.shift.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [rejectedShifts, searchQuery]);

  const handleShiftPress = (request: SwapRequest) => {
    router.push({
      pathname: "/(shifts)/[id]/shift-details",
      params: {
        id: request.id,
        shift: encodeURIComponent(JSON.stringify(request.shift)),
        isReadOnly: "true",
      },
    });
  };

  const renderShiftCard = (request: SwapRequest) => (
    <Pressable
      key={request.id}
      onPress={() => handleShiftPress(request)}
      accessibilityRole="button"
      className="bg-white rounded-lg p-4 mb-3"
    >
      <View className="flex flex-col gap-2">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <Text className="text-sm text-amber-700">
              {request.shift.department}
            </Text>
            <View
              className={`px-3 py-0.5 rounded-full ${
                request.shift.dayType === "Full Day"
                  ? "bg-amber-100"
                  : "bg-teal-100"
              }`}
            >
              <Text
                className={`text-xs ${
                  request.shift.dayType === "Full Day"
                    ? "text-amber-700"
                    : "text-primary"
                }`}
              >
                {request.shift.dayType ?? "Full day"}
              </Text>
            </View>
          </View>
        </View>

        <Text fontWeight="SemiBold" className="">
          {formatTimeRange(request.shift.startTime, request.shift.endTime)}
        </Text>

        <Text className="text-gray-500 text-sm">
          {new Date(request.shift.dateISO).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </Text>

        <View className="flex-row items-center flex-wrap gap-2">
          <Text className="text-secondary-dark text-sm">
            {request.shift.title}
          </Text>
          {typeof request.shift.shiftMembersCount === "number" && (
            <>
              <Text className="text-secondary-dark text-sm">|</Text>
              <UserGroupIcon color="#CBCBCB" />
              <Text className="text-secondary-dark text-sm">
                {request.shift.shiftMembersCount} others
              </Text>
            </>
          )}
        </View>
      </View>
    </Pressable>
  );

  return (
    <View className="bg-[#F7F9FB] flex-1">
      <HeaderDetails title="Rejected shifts" />

      <ScrollView className="flex-1">
        {/* Title and Search Bar Section - White Background */}
        <View className="bg-white p-4 mb-4">
          <Text
            className="text-lg mb-4"
            style={{ fontFamily: "Lexend-SemiBold" }}
          >
            Rejected shifts
          </Text>

          <SearchBar
            placeHolder="Search for shift"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Shift Cards Section - Light Gray Background */}
        <View className="px-4">
          {filteredShifts.map((request) => renderShiftCard(request))}
        </View>
      </ScrollView>
    </View>
  );
}
