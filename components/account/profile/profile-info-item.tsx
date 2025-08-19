import React from "react";
import { Text, View } from "react-native";

interface ProfileInfoItemProps {
  label: string;
  value: string | React.ReactNode;
  isLast?: boolean;
  valueClassName?: string;
  labelClassName?: string;
  containerClassName?: string;
  showBorder?: boolean;
}

export default function ProfileInfoItem({
  label,
  value,
  isLast = false,
  valueClassName = "text-lg font-semibold mt-1",
  labelClassName = "text-gray-500",
  containerClassName = "",
  showBorder = true,
}: ProfileInfoItemProps) {
  const borderClass = showBorder && !isLast ? "border-b border-gray-200" : "";

  return (
    <View className={`py-4 ${borderClass} ${containerClassName}`}>
      <Text className={labelClassName}>{label}</Text>
      {typeof value === "string" ? (
        <Text className={valueClassName}>{value}</Text>
      ) : (
        <View className="mt-1">{value}</View>
      )}
    </View>
  );
}
