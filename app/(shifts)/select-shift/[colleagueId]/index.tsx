import SelectableAgendaItem from "@/components/calendar/SelectableAgendaItem";
import HeaderDetails from "@/components/common/header-details";
import SearchBar from "@/components/common/search-bar";
import { Button } from "@/components/nativewindui/button";
import { Text } from "@/components/nativewindui/Text";
import { ShiftItem } from "@/lib/types/shifts";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import { FlatList, ScrollView, View } from "react-native";

export default function ShiftSelectionScreen() {
  const params = useLocalSearchParams<{
    colleagueId: string;
    colleagueName: string;
    colleagueRole: string;
  }>();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedShiftId, setSelectedShiftId] = useState<string>("");

  // Mock data for available shifts
  const availableShifts: ShiftItem[] = useMemo(
    () => [
      {
        id: "1",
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
      {
        id: "2",
        dateISO: "2023-04-14",
        title: "The Nairobi Hospital",
        branch: "Main Branch",
        department: "Emergency Dept",
        startTime: "8:00AM",
        endTime: "4:00PM",
        duration: "8h",
        dayType: "Full Day",
        shiftMembersCount: 8,
      },
      {
        id: "3",
        dateISO: "2023-04-16",
        title: "The Nairobi Hospital",
        branch: "Main Branch",
        department: "Cardiology Dept",
        startTime: "9:00AM",
        endTime: "5:00PM",
        duration: "8h",
        dayType: "Full Day",
        shiftMembersCount: 6,
      },
    ],
    []
  );

  // Filter shifts based on search query
  const filteredShifts = useMemo(() => {
    if (!searchQuery.trim()) return availableShifts;
    return availableShifts.filter(
      (shift) =>
        shift.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shift.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [availableShifts, searchQuery]);

  const handleShiftSelect = (shift: ShiftItem) => {
    setSelectedShiftId(shift.id);
  };

  const handleReview = () => {
    if (selectedShiftId) {
      const selectedShift = availableShifts.find(
        (s) => s.id === selectedShiftId
      );
      router.push({
        pathname: "/(shifts)/swap-shift/review",
        params: {
          colleagueId: params.colleagueId,
          colleagueName: params.colleagueName,
          colleagueRole: params.colleagueRole,
          shiftId: selectedShiftId,
          shiftData: JSON.stringify(selectedShift),
        },
      });
    }
  };

  return (
    <View className="bg-[#F7F9FB] flex-1">
      <HeaderDetails title="Select shift" />

      <ScrollView className="flex-1">
        <View className="p-4 bg-white rounded-lg ">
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

          <Text className="text-gray-600 text-sm mb-3">
            Select a shift to swap
          </Text>

          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeHolder="Search for department"
          />
        </View>
        <View className="flex-1 p-4">
          <FlatList
            data={filteredShifts}
            renderItem={({ item }) => (
              <SelectableAgendaItem
                item={item}
                isSelected={selectedShiftId === item.id}
                onSelect={handleShiftSelect}
              />
            )}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>

      <View className="bg-white p-4 border-t border-gray-100 ">
        <Button
          className={`w-full mb-4 rounded-lg  ${
            selectedShiftId ? "bg-primary" : "bg-gray-300"
          }`}
          onPress={handleReview}
          disabled={!selectedShiftId}
        >
          <Text
            className={`text-lg ${
              selectedShiftId ? "text-white" : "text-gray-500"
            }`}
          >
            Review
          </Text>
        </Button>
      </View>
    </View>
  );
}
