import { useGetSubSpecialties } from "@/actions/onboarding/mutations";
import { SubSpecialty } from "@/actions/onboarding/types";
import CloseIcon from "@/components/icons/CloseIcon";
import { Button } from "@/components/nativewindui/button";
import { Input } from "@/components/nativewindui/input";
import { Text } from "@/components/nativewindui/Text";
import { useOnboardingStore } from "@/store/onboarding";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, View } from "react-native";
import { MagnifyingGlassIcon } from "react-native-heroicons/outline";
import { SafeAreaView } from "react-native-safe-area-context";

const SubSpecialtySelection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { specialty_id } = useLocalSearchParams<{ specialty_id: string }>();
  const { data: subSpecialties, isLoading } = useGetSubSpecialties(
    specialty_id || "",
  );

  const { formData, updateIndustrySelectionField } = useOnboardingStore();
  const [selectedSubSpecialty, setSelectedSubSpecialty] = useState(
    formData.industrySelection.subSpecialty.id,
  );

  // Filter sub-specialties based on search query
  const filteredSubSpecialties = useMemo(() => {
    if (!subSpecialties) return [];
    if (!searchQuery.trim()) return subSpecialties;
    return subSpecialties.filter((subSpecialty) =>
      subSpecialty.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [subSpecialties, searchQuery]);

  // Group sub-specialties by first letter
  const groupedSubSpecialties = useMemo(() => {
    const groups: { [key: string]: typeof subSpecialties } = {};
    filteredSubSpecialties.forEach((subSpecialty) => {
      const firstLetter = subSpecialty.name.charAt(0).toUpperCase();
      if (!groups[firstLetter]) {
        groups[firstLetter] = [];
      }
      groups[firstLetter].push(subSpecialty);
    });
    return groups;
  }, [filteredSubSpecialties]);

  const handleSubSpecialtySelect = (subSpecialty: SubSpecialty) => {
    setSelectedSubSpecialty(subSpecialty.id);
    updateIndustrySelectionField("subSpecialty", {
      name: subSpecialty.name,
      id: subSpecialty.id,
    });
  };

  const handleSave = () => {
    if (selectedSubSpecialty) {
      router.back();
    }
  };

  const renderSubSpecialtyItem = ({ item }: { item: SubSpecialty }) => (
    <Pressable
      className="flex-row items-center justify-between py-4 px-6 border-b border-gray-100"
      onPress={() => handleSubSpecialtySelect(item)}
    >
      <Text className="text-gray-900 text-base flex-1">{item.name}</Text>
      <View
        className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
          selectedSubSpecialty === item.id
            ? "bg-[#179189] border-[#179189]"
            : "border-gray-300 bg-white"
        }`}
      >
        {selectedSubSpecialty === item.id && (
          <View className="w-2 h-2 bg-white rounded-full" />
        )}
      </View>
    </Pressable>
  );

  const renderSectionHeader = ({ section }: { section: { title: string } }) => (
    <View className="bg-gray-50 px-6 py-3">
      <Text className="text-gray-600 font-bold text-lg">{section.title}</Text>
    </View>
  );

  const sections = Object.keys(groupedSubSpecialties).map((letter) => ({
    title: letter,
    data: groupedSubSpecialties[letter],
  }));

  if (isLoading) {
    return (
      <SafeAreaView
        edges={["top", "bottom"]}
        className="flex-1 justify-center items-center bg-white"
      >
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top", "bottom"]} className="flex-1  bg-white">
      <View className="flex flex-row justify-between items-center px-4">
        <Text fontWeight="Bold" className="text-xl p-4">
          Add Sub-specialty
        </Text>
        <Pressable
          className="w-9 h-9 flex justify-center items-center bg-[#DEF3F2] rounded-full"
          onPress={() => router.back()}
        >
          <CloseIcon />
        </Pressable>
      </View>

      <View className="flex-1 mt-4 px-4">
        <View className="mb-4">
          <View className="relative">
            <View className="absolute left-3 top-3 z-10">
              <MagnifyingGlassIcon size={20} color="#9CA3AF" />
            </View>
            <Input
              placeholder="Search for sub-specialty"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="rounded-lg border-gray-200 pl-10 pr-4 py-3"
            />
          </View>
        </View>

        <FlatList
          data={sections}
          renderItem={({ item: section }) => (
            <View key={section.title}>
              {renderSectionHeader({ section })}

              {section.data?.map((subSpecialty) => (
                <View key={subSpecialty.id}>
                  {renderSubSpecialtyItem({ item: subSpecialty })}
                </View>
              ))}
            </View>
          )}
          keyExtractor={(section) => section.title}
          showsVerticalScrollIndicator={false}
        />

        <View className="mt-8 mb-2 py-8 px-2">
          <Button
            className={`w-full rounded-lg py-4 ${
              selectedSubSpecialty ? "bg-[#179189]" : "bg-gray-300"
            }`}
            onPress={handleSave}
            disabled={!selectedSubSpecialty}
          >
            <Text
              className={`font-semibold text-base ${
                selectedSubSpecialty ? "text-white" : "text-gray-500"
              }`}
            >
              Save
            </Text>
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SubSpecialtySelection;
