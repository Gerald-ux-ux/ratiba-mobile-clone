import { Text } from "@/components/nativewindui/Text";
import { ShiftItem } from "@/lib/types/shifts";
import { formatTimeRange } from "@/lib/utils/date";
import React from "react";
import { View } from "react-native";
import UserGroupIcon from "../icons/UserGroupIcon";

type Props = { item: ShiftItem };

const AgendaListItem = ({ item }: Props) => {
  return (
    <View className="flex flex-col gap-2 rounded-xl px-2 py-1 bg-white">
      <View className="flex-row items-center justify-between">
        <View className="flex-row mt-2 items-center gap-3">
          <View
            className={`px-3 py-0.5 rounded-full ${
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
            {item.dayType ?? "Full day"}
          </Text>
        </View>
      </View>

      <Text fontWeight="SemiBold" className="">
        {formatTimeRange(item.startTime, item.endTime)}
      </Text>

      <View className="flex-row items-center flex-wrap gap-2">
        <Text
          className={`${
            item.status === "Ongoing" ? "text-amber-700" : "text-primary"
          } text-sm`}
        >
          {item.department}
        </Text>
        <Text className="text-secondary-dark text-sm">|</Text>
        <Text className="text-secondary-dark text-sm">{item.title}</Text>
        {typeof item.shiftMembersCount === "number" && (
          <>
            <Text className="text-secondary-dark text-sm">|</Text>
            <UserGroupIcon color="#CBCBCB" />
            <Text className="text-secondary-dark text-sm">
              {item.shiftMembersCount} others
            </Text>
          </>
        )}
      </View>
    </View>
  );
};

export default AgendaListItem;
