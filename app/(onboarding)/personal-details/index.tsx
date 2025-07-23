import { GradientHeader } from "@/components/GradientHeader";
import { Text } from "@/components/nativewindui/Text";
import React, { useState } from "react";
import { Pressable, View } from "react-native";

import CloseIcon from "@/components/icons/CloseIcon";
import { Button } from "@/components/nativewindui/button";
import { Input } from "@/components/nativewindui/input";
import ExitModal from "@/components/onboarding/ExitModal";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Link } from "expo-router";

const IndentificationDetails = () => {
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [location, setLocation] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Basic details"
        subtitle="Tell us more about yourself so we can personalize your profile"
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

      <View className="flex flex-col justify-between p-4  py-6">
        <View className="flex flex-col gap-3">
          <View>
            <Text className="text-sm font-medium text-[#666] my-1">
              National ID Number
            </Text>
            <Input
              placeholder="National ID Number"
              onChangeText={(text) => {
                setNationalId(text);
              }}
              value={nationalId}
              keyboardType="number-pad"
              autoCapitalize="none"
              textContentType="none"
            />
          </View>

          <View>
            <Text className="text-sm font-medium text-[#666] my-1">
              Date of birth
            </Text>
            <Pressable
              className="border border-[#A3A3A3] rounded-[4px] p-2 w-full  justify-center items-start"
              onPress={() => {
                setIsDatePickerVisible(true);
              }}
            >
              <Text className="text-gray-500 text-sm">
                {selectedDate.toLocaleDateString("en-US", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                })}
              </Text>
            </Pressable>

            {isDatePickerVisible && (
              <DateTimePicker
                accentColor="#000"
                mode="date"
                value={selectedDate}
                onChange={(_, selectedDate) => {
                  console.log(selectedDate);
                  setSelectedDate(selectedDate || new Date());
                  setIsDatePickerVisible(false);
                }}
                onTouchCancel={() => {
                  console.log("touch cancel");
                  setIsDatePickerVisible(false);
                }}
              />
            )}
          </View>

          <View>
            <Text className="text-sm font-medium text-[#666] my-1">
              Location
            </Text>
            <Input
              placeholder="Location"
              onChangeText={(text) => {
                setLocation(text);
              }}
              value={location}
              keyboardType="default"
              inputMode="text"
              textContentType="none"
            />
          </View>
        </View>

        <View className="flex flex-col gap-6 mt-20">
          <Link
            className="w-full"
            href="/(onboarding)/profession-details"
            asChild
          >
            <Button className=" w-full text-white">
              <Text className="text-white">Next</Text>
            </Button>
          </Link>
          <Link className="w-full" href="/(onboarding)" asChild>
            <Button className="w-full bg-white ">
              <Text className="text-primary">Previous</Text>
            </Button>
          </Link>
        </View>
      </View>
    </View>
  );
};

export default IndentificationDetails;
