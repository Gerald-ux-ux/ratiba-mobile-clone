import React from "react";
import { Text, View } from "react-native";
import { ClockIcon, MapPinIcon } from "react-native-heroicons/outline";

interface ShiftLocationSectionProps {
  title: string;
  branch: string;
  timeRange: string;
  relativeText: string;
  longDate: string;
}

export default function ShiftLocationSection({
  title,
  branch,
  timeRange,
  relativeText,
  longDate,
}: ShiftLocationSectionProps) {
  return (
    <View className="bg-white p-4 mb-0.5">
      <View className="flex-row items-start gap-3 mb-5">
        <MapPinIcon color="#0D7377" width={22} height={22} />
        <View className="flex-1">
          <Text style={{ fontFamily: "Lexend-SemiBold" }} className="text-base">
            {title}
          </Text>
          <Text className="text-gray-500 mt-1">Main Branch · {branch}</Text>
        </View>
      </View>

      <View className="flex-row items-start gap-3">
        <ClockIcon color="#0D7377" width={22} height={22} />
        <View className="flex-1">
          <View className="flex-row items-center flex-wrap gap-2">
            <Text
              className="text-base"
              style={{ fontFamily: "Lexend-SemiBold" }}
            >
              {timeRange}
            </Text>
            <Text className="text-gray-400">·</Text>
            <Text className="text-amber-600">{relativeText}</Text>
          </View>
          <Text className="text-gray-500 mt-1">{longDate}</Text>
        </View>
      </View>
    </View>
  );
}
