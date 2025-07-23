import { GradientHeader } from "@/components/GradientHeader";
import CloseIcon from "@/components/icons/CloseIcon";
import { Button } from "@/components/nativewindui/button";
import { Input } from "@/components/nativewindui/input";
import CustomModal from "@/components/onboarding/CustomModal";
import ExitModal from "@/components/onboarding/ExitModal";
import ProfessionItem from "@/components/onboarding/ProfessionItem";
import { Link } from "expo-router";
import React, { useState } from "react";
import { FlatList, Pressable, ScrollView, Text, View } from "react-native";

const ProfessionDetails = () => {
  const [isProfessionModalOpen, setProfessionModalOpen] = useState(false);
  const [isIndustryModalOpen, setIndustryModalOpen] = useState(false);
  const [selectedProfession, setSelectedProfession] = useState("");

  // profession specific fields
  const [isField1ModalOpen, setField1Open] = useState(false);
  const [isField2ModalOpen, setField2Open] = useState(false);
  const [selectedField1, setSelectedField1] = useState("");
  const [selectedField2, setSelectedField2] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="One last step"
        subtitle="Tell us more about your work so we can personalise your profile"
        fontWeight="bold"
        rightAction={
          <Pressable
            className="p-2 rounded-full bg-white"
            onPress={() => {
              setIsExitModalOpen(true);
            }}
          >
            <CloseIcon />
          </Pressable>
        }
      />

      {isExitModalOpen && (
        <ExitModal isOpen={isExitModalOpen} toggleModal={setIsExitModalOpen} />
      )}
      <ScrollView className="flex flex-col  p-4  py-6">
        <View className="flex flex-col gap-3">
          <View>
            <Text className="text-sm font-medium text-[#666] my-1">
              Industry <Text className="text-red-500">*</Text>
            </Text>
            <Pressable
              className="border border-[#A3A3A3] rounded-[4px] p-2 w-full  justify-center items-start"
              onPress={() => {
                setIndustryModalOpen(true);
              }}
            >
              <Text className="text-gray-500 text-sm">
                {selectedProfession || "Select industry"}
              </Text>
            </Pressable>
            <CustomModal
              visible={isIndustryModalOpen}
              onClose={() => {
                setIndustryModalOpen(false);
              }}
              title="Choose your industry"
            >
              <FlatList
                data={Array.from({ length: 100 }, (_, i) => `Industry ${i}`)}
                renderItem={({ item }) => (
                  <ProfessionItem
                    title={item}
                    id={item}
                    onSelect={(id) => {
                      setSelectedProfession(id);
                      setIndustryModalOpen(false);
                    }}
                  />
                )}
              />
            </CustomModal>
          </View>

          {/* type of profession */}
          <View>
            <Text className="text-sm font-medium text-[#666] my-1">
              Type of profession <Text className="text-red-500">*</Text>
            </Text>
            <Pressable
              className="border border-[#A3A3A3] rounded-[4px] p-2 w-full  justify-center items-start"
              onPress={() => {
                setProfessionModalOpen(true);
              }}
            >
              <Text className="text-gray-500 text-sm">
                {selectedProfession || "Select type of profession"}
              </Text>
            </Pressable>
            <CustomModal
              visible={isProfessionModalOpen}
              onClose={() => {
                setProfessionModalOpen(false);
              }}
              title="Choose your profession"
            >
              <FlatList
                data={Array.from(
                  { length: 100 },
                  (_, i) => `Type of profession ${i}`
                )}
                renderItem={({ item }) => (
                  <ProfessionItem
                    title={item}
                    id={item}
                    onSelect={(id) => {
                      setSelectedProfession(id);
                      setProfessionModalOpen(false);
                    }}
                  />
                )}
              />
            </CustomModal>
          </View>

          {/* job title */}
          <View>
            <Text className="text-sm font-medium text-[#666] my-1">
              Custom Field 1 <Text className="text-red-500">*</Text>
            </Text>
            <Pressable
              className="border border-[#A3A3A3] rounded-[4px] p-2 w-full  justify-center items-start"
              onPress={() => {
                setField1Open(true);
              }}
            >
              <Text className="text-gray-500 text-sm">
                {selectedField1 || "Select field 1"}
              </Text>
            </Pressable>
            <CustomModal
              visible={isField1ModalOpen}
              onClose={() => {
                setField1Open(false);
              }}
              title="Choose your type"
            >
              <FlatList
                data={Array.from(
                  { length: 100 },
                  (_, i) => `Medical Personnel ${i}`
                )}
                renderItem={({ item }) => (
                  <ProfessionItem
                    title={item}
                    id={item}
                    onSelect={(id) => {
                      setSelectedField1(id);
                      setField1Open(false);
                    }}
                  />
                )}
              />
            </CustomModal>
          </View>

          {/* Speciality */}
          <View>
            <Text className="text-sm font-medium text-[#666] my-1">
              Custom Field 2 <Text className="text-red-500">*</Text>
            </Text>
            <Pressable
              className="border border-[#A3A3A3] rounded-[4px] p-2 w-full  justify-center items-start"
              onPress={() => {
                setField2Open(true);
              }}
            >
              <Text className="text-gray-500 text-sm">
                {selectedField2 || "Select field 2"}
              </Text>
            </Pressable>
            <CustomModal
              visible={isField2ModalOpen}
              onClose={() => {
                setField2Open(false);
              }}
              title="Choose your speciality"
            >
              <FlatList
                data={Array.from({ length: 100 }, (_, i) => `Speciality ${i}`)}
                renderItem={({ item }) => (
                  <ProfessionItem
                    title={item}
                    id={item}
                    onSelect={(id) => {
                      setSelectedField2(id);
                      setField2Open(false);
                    }}
                  />
                )}
              />
            </CustomModal>
          </View>

          {/* registered number */}
          <View>
            <Text className="text-sm font-medium text-[#666] my-1">
              Registration Number <Text className="text-red-500">*</Text>
            </Text>
            <Input
              placeholder="Registration Number"
              onChangeText={(text) => {
                setRegistrationNumber(text);
              }}
              value={registrationNumber}
              keyboardType="number-pad"
              autoCapitalize="none"
              textContentType="none"
            />
          </View>
        </View>
        <View className="flex flex-col gap-6 mt-20">
          <Link
            className="w-full"
            href="/(onboarding)/onboarding-complete"
            asChild
          >
            <Button className=" w-full text-white">
              <Text className="text-white">Save</Text>
            </Button>
          </Link>
          <Link
            className="w-full"
            href="/(onboarding)/personal-details"
            asChild
          >
            <Button className="w-full bg-white">
              <Text className="text-primary">Previous</Text>
            </Button>
          </Link>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfessionDetails;
