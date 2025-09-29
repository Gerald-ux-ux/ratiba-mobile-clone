import { Text } from "@/components/nativewindui/Text";
import { ShiftItem } from "@/lib/types/shifts";
import { cn } from "@/lib/utils";
import { formatTimeRange } from "@/lib/utils/date";
import React from "react";
import { Pressable, View } from "react-native";
import UserGroupIcon from "../icons/UserGroupIcon";

interface SelectableAgendaItemProps {
  item: ShiftItem | ShiftItem[];
  isSelected?: boolean;
  onSelect?: (item: ShiftItem) => void;
  selectable?: boolean;
}

const SelectableAgendaItem = ({
  item,
  isSelected = false,
  onSelect,
  selectable = true,
}: SelectableAgendaItemProps) => {
  // Handle both single item and array of items
  const items = Array.isArray(item) ? item : [item];
  const handlePress = (shiftItem: ShiftItem) => {
    if (selectable && onSelect) {
      onSelect(shiftItem);
    }
  };

  const renderShiftItem = (shiftItem: ShiftItem, index: number) => {
    const Component = selectable ? Pressable : View;

    return (
      <Component
        key={shiftItem.id}
        onPress={selectable ? () => handlePress(shiftItem) : undefined}
        accessibilityRole={selectable ? "button" : undefined}
        accessibilityLabel={
          selectable ? `Select shift ${shiftItem.title}` : undefined
        }
      >
        <View
          className={`flex flex-col gap-2 rounded-xl px-3 py-1 border border-gray-200 mb-3 ${
            isSelected ? "border border-[#53A24C] bg-[#53A24C]/5" : ""
          }`}
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-row mt-2 items-center gap-3">
              <Text className="text-sm text-amber-700">
                {shiftItem.department}
              </Text>
              <View
                className={`px-3 py-0.5 rounded-full ${
                  shiftItem.dayType === "Full Day"
                    ? "bg-amber-100"
                    : "bg-teal-100"
                }`}
              >
                <Text
                  className={cn(
                    shiftItem.dayType === "Full Day"
                      ? "text-amber-700 "
                      : "text-primary",
                    "text-xs"
                  )}
                >
                  {shiftItem.dayType ?? "Full day"}
                </Text>
              </View>
            </View>
            {isSelected && (
              <View className="w-6 h-6 bg-primary rounded-full items-center justify-center">
                <Text className="text-white text-sm">✓</Text>
              </View>
            )}
          </View>

          <Text fontWeight="SemiBold" className="">
            {formatTimeRange(shiftItem.startTime, shiftItem.endTime)}
          </Text>

          <Text className="text-gray-500 text-sm">
            {new Date(shiftItem.dateISO).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </Text>

          <View className="flex-row items-center flex-wrap gap-2">
            <Text className="text-secondary-dark text-sm">
              {shiftItem.title}
            </Text>
            {typeof shiftItem.shiftMembersCount === "number" && (
              <>
                <Text className="text-secondary-dark text-sm">|</Text>
                <UserGroupIcon color="#CBCBCB" />
                <Text className="text-secondary-dark text-sm">
                  {shiftItem.shiftMembersCount} others
                </Text>
              </>
            )}
          </View>
        </View>
      </Component>
    );
  };

  return (
    <View>
      {items.map((shiftItem, index) => renderShiftItem(shiftItem, index))}
    </View>
  );
};

export default SelectableAgendaItem;
