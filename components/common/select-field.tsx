import CustomModal from "@/components/onboarding/CustomModal";
import ProfessionItem from "@/components/onboarding/ProfessionItem";
import { cn } from "@/lib/utils";
import { router } from "expo-router";
import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";

interface SelectOption {
  id: string;
  name: string;
}

interface SelectFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onSelect: (id: string) => void;
  options: SelectOption[];
  isRequired?: boolean;
  isVisible?: boolean;
  isSpecialty?: boolean;
  isSubSpecialty?: boolean;
  specialtyId?: string;
  isLoading?: boolean;
}

export default function SelectField({
  label,
  placeholder,
  value,
  onSelect,
  options,
  isRequired = false,
  isVisible = true,
  isSpecialty = false,
  isSubSpecialty = false,
  specialtyId,
  isLoading,
}: SelectFieldProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  if (!isVisible) return null;

  const handlePress = () => {
    if (isSpecialty) {
      // Navigate to specialty selection page
      router.push("/(onboarding)/specialty-selection");
    } else if (isSubSpecialty) {
      // Navigate to sub-specialty selection page
      router.push({
        pathname: "/(onboarding)/subspecialty-selection",
        params: { specialty_id: specialtyId },
      });
    } else {
      // Open modal for other selections
      setIsModalOpen(true);
    }
  };

  return (
    <View>
      <Pressable
        className="border border-[#A3A3A3] rounded-[4px] p-2 w-full justify-center items-start"
        onPress={handlePress}
      >
        <Text
          className={cn(
            value ? "text-black" : "text-gray-500",
            (isSpecialty || isSubSpecialty) && "text-sm"
          )}
        >
          {value || placeholder}
        </Text>
      </Pressable>
      {!(isSpecialty || isSubSpecialty) && (
        <CustomModal
          isLoading={isLoading}
          visible={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
          }}
          title={`Select ${label.toLowerCase()}`}
        >
          <FlatList
            data={options}
            renderItem={({ item }) => (
              <ProfessionItem
                title={item.name}
                id={item.id}
                onSelect={(id) => {
                  onSelect(id);
                  setIsModalOpen(false);
                }}
              />
            )}
            keyExtractor={(item) => item.id}
          />
        </CustomModal>
      )}
    </View>
  );
}
