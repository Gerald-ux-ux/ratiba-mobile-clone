import { GradientHeader } from "@/components/GradientHeader";
import { ChevronLeftIcon } from "@/components/icons/ChevronLeftIcon";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ChevronDownIcon } from "react-native-heroicons/outline";

export default function Earnings() {
  const [selectedYear] = useState("Select a year");
  const [selectedMonth, setSelectedMonth] = useState("This month");

  const earnings = [
    {
      hospital: "The Nairobi Hospital",
      branch: "Arwings Kodheck Branch",
      status: "Permanent Employee",
      monthly: "KES 96,000",
      extra: "KES 30,000",
      total: "KES 126,000",
    },
    {
      hospital: "The Nairobi Hospital",
      branch: "Arwings Kodheck Branch",
      status: "Permanent Consultant",
      monthly: "KES 96,000",
      extra: "KES 30,000",
      total: "KES 126,000",
    },
    {
      hospital: "The Nairobi Hospital",
      branch: "Arwings Kodheck Branch",
      status: "Contract Employee",
      monthly: "KES 96,000",
      extra: "KES 30,000",
      total: "KES 126,000",
    },
    {
      hospital: "The Nairobi Hospital",
      branch: "Arwings Kodheck Branch",
      status: "Locum Employee",
      monthly: "KES 96,000",
      extra: null,
      total: "KES 96,000",
    },
    {
      hospital: "The Nairobi Hospital",
      branch: "Arwings Kodheck Branch",
      status: "Contract Consultant",
      monthly: "KES 96,000",
      extra: null,
      total: "KES 96,000",
    },
    {
      hospital: "The Nairobi Hospital",
      branch: "Arwings Kodheck Branch",
      status: "Locum Consultant",
      monthly: "KES 96,000",
      extra: null,
      total: "KES 96,000",
    },
  ];

  const months = [
    "This month",
    "Last month",
    "April",
    "March",
    "February",
    "January",
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Permanent Employee":
      case "Contract Employee":
      case "Locum Employee":
        return "bg-orange-100 text-orange-500";
      case "Permanent Consultant":
      case "Contract Consultant":
      case "Locum Consultant":
        return "bg-teal-100 text-teal-500";
      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <View className="bg-white flex-1">
      <GradientHeader
        between={
          <View className="flex-row items-center my-4 justify-between  w-full">
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon />
            </TouchableOpacity>
            <Text className="text-white text-lg font-bold">Earnings</Text>
            <Text className=""></Text>
          </View>
        }
      />
      <View className="p-4 border-b border-gray-200">
        <View className="flex-row justify-between items-center">
          <Text className="font-bold">{selectedYear}</Text>
          <ChevronDownIcon color="black" size={20} />
        </View>
      </View>
      <View className="p-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {months.map((month) => (
            <TouchableOpacity
              key={month}
              onPress={() => setSelectedMonth(month)}
              className={`px-4 py-2 rounded-full mr-2 ${
                selectedMonth === month ? "bg-primary-500" : "bg-gray-100"
              }`}
            >
              <Text
                className={`${
                  selectedMonth === month ? "text-white" : "text-gray-500"
                }`}
              >
                {month}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView className="p-4">
        <Text className="font-bold mb-4">All</Text>
        {earnings.map((earning, index) => (
          <View
            key={index}
            className="mb-4 p-4 border border-gray-200 rounded-lg"
          >
            <View className="flex-row justify-between items-start">
              <View>
                <Text className="font-bold text-lg">{earning.hospital}</Text>
                <Text className="text-gray-500">{earning.branch}</Text>
              </View>
              <Text
                className={`px-2 py-1 rounded-full text-xs ${getStatusStyle(
                  earning.status
                )}`}
              >
                {earning.status}
              </Text>
            </View>

            <View className="flex-row justify-between mt-4">
              <View>
                <Text className="text-gray-500">
                  {earning.extra ? "Monthly " : ""}Earnings
                </Text>
                <Text className="font-semibold">{earning.monthly}</Text>
              </View>
              {earning.extra && (
                <View>
                  <Text className="text-gray-500">Extra earning</Text>
                  <Text className="font-semibold">{earning.extra}</Text>
                </View>
              )}
            </View>

            <View className="border-t border-gray-200 mt-4 pt-4">
              <Text className="text-gray-500">Total</Text>
              <Text className="font-bold text-xl">{earning.total}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
