import SearchBar from "@/components/common/search-bar";
import { Button } from "@/components/nativewindui/button";
import { Text } from "@/components/nativewindui/Text";
import CustomModal from "@/components/onboarding/CustomModal";
import { ShiftMember } from "@/lib/types/shifts";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { FlatList, View } from "react-native";

interface SwapShiftModalProps {
  visible: boolean;
  onClose: () => void;
  colleagues: ShiftMember[];
}

export default function SwapShiftModal({
  visible,
  onClose,
  colleagues,
}: SwapShiftModalProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter colleagues based on search query
  const filteredColleagues = useMemo(() => {
    if (!searchQuery.trim()) return colleagues;
    return colleagues.filter(
      (colleague) =>
        colleague.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        colleague.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [colleagues, searchQuery]);

  const handleColleagueSelect = (colleague: ShiftMember) => {
    // Navigate to shift selection screen with colleague data
    router.push({
      pathname: "/(shifts)/select-shift/[colleagueId]",
      params: {
        colleagueId: colleague.id,
        colleagueName: colleague.name,
        colleagueRole: colleague.role,
      },
    });
    onClose();
  };

  const renderColleagueItem = ({ item }: { item: ShiftMember }) => (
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
      <Button
        className="bg-tertiary px-4 py-2 rounded-md"
        onPress={() => handleColleagueSelect(item)}
      >
        <Text
          className="text-primary text-sm"
          style={{ fontFamily: "Lexend-SemiBold" }}
        >
          Select
        </Text>
      </Button>
    </View>
  );

  return (
    <CustomModal visible={visible} onClose={onClose} title="Swap shift">
      <View className="p-4">
        <Text className="text-gray-600 text-sm mb-4">
          Search for colleague to start swap shift process.
        </Text>

        <View className="mb-4">
          <SearchBar
            placeHolder="Search for colleague"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <FlatList
          data={filteredColleagues}
          renderItem={renderColleagueItem}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View className="h-2" />}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </CustomModal>
  );
}
