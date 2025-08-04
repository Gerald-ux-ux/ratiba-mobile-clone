import CloseIcon from '@/components/icons/CloseIcon';
import { Button } from '@/components/nativewindui/button';
import { Input } from '@/components/nativewindui/input';
import { Text } from '@/components/nativewindui/Text';
import { useIndustryStore } from '@/store/industry';
import { useOnboardingStore } from '@/store/onboarding';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, SafeAreaView, View } from 'react-native';
import { MagnifyingGlassIcon } from 'react-native-heroicons/outline';

const SpecialtySelection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const { specialties } = useIndustryStore();
  const { updateIndustrySelectionField } = useOnboardingStore();

  // Filter specialties based on search query
  const filteredSpecialties = useMemo(() => {
    if (!searchQuery.trim()) return specialties;
    return specialties.filter(specialty =>
      specialty.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [specialties, searchQuery]);

  // Group specialties by first letter
  const groupedSpecialties = useMemo(() => {
    const groups: { [key: string]: typeof specialties } = {};
    filteredSpecialties.forEach(specialty => {
      const firstLetter = specialty.name.charAt(0).toUpperCase();
      if (!groups[firstLetter]) {
        groups[firstLetter] = [];
      }
      groups[firstLetter].push(specialty);
    });
    return groups;
  }, [filteredSpecialties]);

  const handleSpecialtySelect = (specialty: (typeof specialties)[0]) => {
    setSelectedSpecialty(specialty.id);
    updateIndustrySelectionField('specialty', {
      name: specialty.name,
      id: specialty.id,
    });
  };

  const handleSave = () => {
    if (selectedSpecialty) {
      router.back();
    }
  };

  const renderSpecialtyItem = ({ item }: { item: (typeof specialties)[0] }) => (
    <Pressable
      className="flex-row items-center justify-between py-4 px-6 border-b border-gray-100"
      onPress={() => handleSpecialtySelect(item)}
    >
      <Text className="text-gray-900 text-base flex-1">{item.name}</Text>
      <View
        className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
          selectedSpecialty === item.id
            ? 'bg-[#179189] border-[#179189]'
            : 'border-gray-300 bg-white'
        }`}
      >
        {selectedSpecialty === item.id && (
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

  const sections = Object.keys(groupedSpecialties).map(letter => ({
    title: letter,
    data: groupedSpecialties[letter],
  }));

  return (
    <SafeAreaView className="flex-1  bg-white">
      {/* Minimal header - just title and X */}
      <View className="flex flex-row justify-between items-center px-4">
        <Text fontWeight="Bold" className="text-xl p-4">
          Add speciality
        </Text>
        <Pressable
          className="w-9 h-9 flex justify-center items-center bg-[#DEF3F2] rounded-full"
          onPress={() => router.back()}
        >
          <CloseIcon />
        </Pressable>
      </View>

      <View className="flex-1 mt-4 px-4">
        {/* Search Input with proper heroicon */}
        <View className="mb-4">
          <View className="relative">
            <View className="absolute left-3 top-3 z-10">
              <MagnifyingGlassIcon size={20} color="#9CA3AF" />
            </View>
            <Input
              placeholder="Search for speciality"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="rounded-lg border-gray-200 pl-10 pr-4 py-3"
            />
          </View>
        </View>

        {/* Specialties List */}
        <FlatList
          data={sections}
          renderItem={({ item: section }) => (
            <View key={section.title}>
              {renderSectionHeader({ section })}
              {section.data.map(specialty => (
                <View key={specialty.id}>
                  {renderSpecialtyItem({ item: specialty })}
                </View>
              ))}
            </View>
          )}
          keyExtractor={section => section.title}
          showsVerticalScrollIndicator={false}
        />

        {/* Save Button - grayed out when no selection */}
        <View className="mt-6 mb-2 px-2">
          <Button
            className={`w-full rounded-lg py-4 ${
              selectedSpecialty ? 'bg-[#179189]' : 'bg-gray-300'
            }`}
            onPress={handleSave}
            disabled={!selectedSpecialty}
          >
            <Text
              className={`font-semibold text-base ${
                selectedSpecialty ? 'text-white' : 'text-gray-500'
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

export default SpecialtySelection;
