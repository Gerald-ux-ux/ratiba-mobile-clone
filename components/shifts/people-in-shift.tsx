import { ShiftMember } from "@/lib/types/shifts";
import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  UserGroupIcon,
} from "react-native-heroicons/outline";

interface PeopleInShiftProps {
  people: ShiftMember[];
  isExpanded: boolean;
  onToggle: () => void;
}

export default function PeopleInShift({
  people,
  isExpanded,
  onToggle,
}: PeopleInShiftProps) {
  const renderPerson = ({ item }: { item: ShiftMember }) => (
    <View className="flex-row items-center gap-3 mb-4">
      <View className="w-12 h-12 bg-orange-500 rounded-full items-center justify-center">
        {item.profileImage ? (
          <Text className="text-white text-lg font-bold">
            {item.name.charAt(0).toUpperCase()}
          </Text>
        ) : (
          <Text className="text-white text-lg font-bold">
            {item.name.charAt(0).toUpperCase()}
          </Text>
        )}
      </View>
      <View className="flex-1">
        <Text className="text-base" style={{ fontFamily: "Lexend-SemiBold" }}>
          {item.name}
        </Text>
        <Text className="text-gray-500 text-sm mt-1">{item.role}</Text>
      </View>
    </View>
  );

  return (
    <View className="bg-white p-4 mb-8">
      <Pressable
        onPress={onToggle}
        accessibilityRole="button"
        className="flex-row items-center justify-between"
      >
        <View className="flex-row  items-center gap-3">
          <UserGroupIcon color="#0D7377" width={22} height={22} />
          <Text className="text-base" style={{ fontFamily: "Lexend-SemiBold" }}>
            {people.length} people in this shift
          </Text>
        </View>
        {isExpanded ? (
          <ChevronUpIcon color="#111" width={20} height={20} />
        ) : (
          <ChevronDownIcon color="#111" width={20} height={20} />
        )}
      </Pressable>

      {isExpanded && (
        <View className="mt-8">
          <FlatList
            data={people}
            ItemSeparatorComponent={() => (
              <View className="h-[1px] bg-gray-100" />
            )}
            contentContainerStyle={{ gap: 6 }}
            renderItem={renderPerson}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        </View>
      )}
    </View>
  );
}
