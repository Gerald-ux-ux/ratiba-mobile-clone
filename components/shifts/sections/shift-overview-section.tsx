import React from "react";
import { Text, View } from "react-native";

interface ShiftOverviewSectionProps {
  department: string;
  timeRange: string;
  longDate: string;
  dayType?: string;
}

export default function ShiftOverviewSection({
  department,
  timeRange,
  longDate,
  dayType = "Full Day",
}: ShiftOverviewSectionProps) {
  return (
    <View className="bg-white p-4 mb-0.5">
      <View className="mt-4">
        <View className="flex-row items-center justify-between">
          <Text
            className="text-primary text-lg"
            style={{ fontFamily: "Lexend-SemiBold" }}
          >
            {department}
          </Text>
          <View className="px-3 py-1 rounded-full bg-amber-50">
            <Text className="text-amber-700 text-sm">{dayType}</Text>
          </View>
        </View>

        <Text
          className="text-2xl mb-2"
          style={{ fontFamily: "Lexend-SemiBold" }}
        >
          {timeRange}
        </Text>
        <Text className="text-gray-500">{longDate}</Text>
      </View>
    </View>
  );
}
