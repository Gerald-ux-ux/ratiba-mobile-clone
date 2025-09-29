import SelectableAgendaItem from "@/components/calendar/SelectableAgendaItem";
import HeaderDetails from "@/components/common/header-details";
import { Text } from "@/components/nativewindui/Text";
import { ShiftItem } from "@/lib/types/shifts";
import { router } from "expo-router";
import React, { useMemo } from "react";
import { ScrollView, View } from "react-native";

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

export default function SwappedShiftsScreen() {
  // Array of swapped shifts
  const swappedShifts: SwapRequest[] = useMemo(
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
        status: "pending",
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
        status: "pending",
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
        status: "pending",
      },
    ],
    []
  );

  const handleShiftPress = (request: SwapRequest) => {
    router.push({
      pathname: "/(shifts)/swap-request/[id]",
      params: {
        id: request.id,
        requestData: JSON.stringify(request),
      },
    });
  };

  return (
    <View className="bg-[#F7F9FB] flex-1">
      <HeaderDetails title="Swapped shifts" />

      <ScrollView className="flex-1">
        {swappedShifts.map((request) => (
          <View key={request.id} className="bg-white p-4 rounded-lg  mb-1">
            <View className="flex-row items-center gap-3 mb-4">
              <View className="w-12 h-12 bg-orange-500 rounded-full items-center justify-center">
                <Text className="text-white text-lg font-bold">
                  {request.requester.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View className="flex-1">
                <Text
                  className="text-base"
                  style={{ fontFamily: "Lexend-SemiBold" }}
                >
                  {request.requester.name}
                </Text>
                <Text className="text-gray-500 text-sm">
                  {request.requester.role}
                </Text>
              </View>
            </View>

            <SelectableAgendaItem
              item={request.shift}
              selectable={true}
              onSelect={() => handleShiftPress(request)}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
