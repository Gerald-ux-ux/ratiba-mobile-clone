import { Text } from "@/components/nativewindui/Text";
import { ShiftItem } from "@/lib/types/shifts";
import { formatTimeRange } from "@/lib/utils/date";
import React from "react";
import { View } from "react-native";

type Props = { item: ShiftItem };

export function ShiftHorizontalCard({ item }: Props) {
  return (
    <View
      className="w-60 mr-4 px-4 py-2  flex flex-col gap-1 rounded-2xl bg-white"
      accessibilityRole="button"
      accessibilityLabel={`${item.title} ${item.department} ${formatTimeRange(
        item.startTime,
        item.endTime
      )}`}
    >
      <View className="flex-row items-center justify-between  ">
        <View
          className={`px-3 py-1 rounded-full ${
            item.status === "Ongoing" ? "bg-amber-100" : "bg-teal-100"
          }`}
        >
          <Text
            fontWeight="SemiBold"
            className={`${
              item.status === "Ongoing" ? "text-amber-700" : "text-primary"
            } text-xs`}
          >
            {item.status ?? "Upcoming"}
          </Text>
        </View>
        <Text className="text-[#666] text-sm">
          {item.dayType ?? "Full Day"}
        </Text>
      </View>

      <Text fontWeight="SemiBold" className="text-sm">
        {formatTimeRange(item.startTime, item.endTime)}
      </Text>

      <Text
        className={`${
          item.status === "Ongoing" ? "text-amber-700" : "text-primary"
        } text-sm `}
      >
        {item.department}
      </Text>
      <Text className="text-secondary-dark text-sm">{item.title}</Text>
    </View>
  );
}

export default ShiftHorizontalCard;
