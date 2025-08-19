import React from "react";
import { Text, View } from "react-native";

interface ProfileInfoSectionProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export default function ProfileInfoSection({
  children,
  title,
  className = "",
}: ProfileInfoSectionProps) {
  return (
    <View className={`mt-8 ${className}`}>
      {title && (
        <View className="mb-4">
          <Text className="text-lg font-bold text-gray-900">{title}</Text>
        </View>
      )}
      {children}
    </View>
  );
}
