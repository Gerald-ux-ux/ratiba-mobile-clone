import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRight,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  ChevronDownIcon,
  MagnifyingGlassIcon,
} from "react-native-heroicons/outline";

export default function Records() {
  const [activeTab, setActiveTab] = useState("Procedures");

  const records = [
    {
      procedure: "Root Canal",
      hospital: "The Nairobi Hospital",
      cost: "KES 12,500",
      status: "New",
      payment: "Insurance",
      itemsUsed: null,
    },
    {
      procedure: "Root Canal",
      hospital: "The Nairobi Hospital",
      cost: "KES 12,500",
      status: null,
      payment: "Insurance",
      itemsUsed: null,
    },
    {
      procedure: "Root Canal",
      hospital: "The Nairobi Hospital",
      cost: "KES 12,500",
      status: null,
      payment: "Cash",
      itemsUsed: 12,
    },
  ];

  const patients = [
    {
      count: 12,
      hospital: "The Nairobi Hospital",
      status: "New",
    },
    {
      count: 2,
      hospital: "The Nairobi Hospital",
      status: null,
    },
    {
      count: 11,
      hospital: "The Nairobi Hospital",
      status: null,
    },
  ];

  const getPaymentStyle = (payment: string) => {
    switch (payment) {
      case "Insurance":
        return "bg-teal-100 text-teal-500";
      case "Cash":
        return "bg-orange-100 text-orange-500";
      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex ml-14 items-center  justify-center">
            <HeaderTitle fontWeight="bold">Records</HeaderTitle>
          </HeaderCenter>
          <HeaderRight className="ml-0">
            <TouchableOpacity className="bg-white px-2 py-1 rounded-full">
              <Text
                style={{ fontFamily: "Lexend-SemiBold" }}
                className="text-primary text-sm"
              >
                Add record
              </Text>
            </TouchableOpacity>
          </HeaderRight>
        </HeaderRow>
      </GradientHeader>
      <View className="p-4">
        <View className="flex-row justify-between items-center">
          <Text className="font-bold text-lg">The Nairobi Hospital</Text>
          <ChevronDownIcon color="black" size={20} />
        </View>
      </View>
      <View className="flex-row border-b border-gray-200">
        <TouchableOpacity
          onPress={() => setActiveTab("Procedures")}
          className={`flex-1 items-center py-3 ${
            activeTab === "Procedures" ? "border-b-2 border-primary-500" : ""
          }`}
        >
          <View className="flex-row items-center">
            <Text
              className={`${
                activeTab === "Procedures"
                  ? "text-primary-500"
                  : "text-gray-500"
              } font-semibold`}
            >
              Procedures
            </Text>
            <View className="bg-red-500 rounded-full w-5 h-5 ml-2 items-center justify-center">
              <Text className="text-white text-xs">1</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab("Patients")}
          className={`flex-1 items-center py-3 ${
            activeTab === "Patients" ? "border-b-2 border-primary-500" : ""
          }`}
        >
          <View className="flex-row items-center">
            <Text
              className={`${
                activeTab === "Patients" ? "text-primary-500" : "text-gray-500"
              } font-semibold`}
            >
              Patients
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <View className="p-4">
        <View className="flex-row items-center bg-gray-100 rounded-lg p-2">
          <MagnifyingGlassIcon color="gray" size={20} />
          <TextInput placeholder="Search" className="ml-2 flex-1" />
        </View>
      </View>
      <ScrollView className="p-4">
        <Text className="text-gray-500 mb-4">Today, 25th Mar, 2022</Text>
        {activeTab === "Procedures" &&
          records.map((record, index) => (
            <View
              key={index}
              className="mb-4 p-4 border border-gray-200 rounded-lg"
            >
              <View className="flex-row justify-between items-start">
                <View>
                  <View className="flex-row items-center">
                    <Text className="font-bold text-lg">
                      {record.procedure}
                    </Text>
                    {record.status && (
                      <Text className="text-red-500 ml-2">{record.status}</Text>
                    )}
                  </View>
                  <Text className="text-gray-500">{record.hospital}</Text>
                </View>
                <Text
                  className={`px-2 py-1 rounded-full text-xs ${getPaymentStyle(
                    record.payment
                  )}`}
                >
                  {record.payment}
                </Text>
              </View>

              <Text className="font-semibold my-4">{record.cost}</Text>

              {record.itemsUsed ? (
                <View className="flex-row justify-between items-center bg-teal-50 p-3 rounded-md">
                  <Text className="text-teal-600">
                    {record.itemsUsed} items used
                  </Text>
                  <TouchableOpacity>
                    <Text className="text-teal-600 font-semibold">
                      See more
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View className="flex-row justify-between">
                  <TouchableOpacity className="bg-teal-100 px-8 py-3 rounded-lg">
                    <Text className="text-teal-600 font-semibold">Accept</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="bg-primary-500 px-8 py-3 rounded-lg">
                    <Text className="text-white font-semibold">
                      View record
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))}
        {activeTab === "Patients" &&
          patients.map((patient, index) => (
            <View
              key={index}
              className="mb-4 p-4 border border-gray-200 rounded-lg"
            >
              <View className="flex-row items-center">
                <Text className="font-bold text-lg">
                  {patient.count} patients
                </Text>
                {patient.status && (
                  <Text className="text-red-500 ml-2">{patient.status}</Text>
                )}
              </View>
              <Text className="text-gray-500 my-4">{patient.hospital}</Text>

              <View className="flex-row justify-between">
                <TouchableOpacity className="bg-teal-100 px-8 py-3 rounded-lg">
                  <Text className="text-teal-600 font-semibold">Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-primary-500 px-8 py-3 rounded-lg">
                  <Text className="text-white font-semibold">View record</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
      </ScrollView>
    </View>
  );
}
