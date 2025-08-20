import BackBtn from "@/components/common/back-btn";

import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";

import { router } from "expo-router";

import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ArrowUpTrayIcon } from "../../components/icons/ArrowUpTrayIcon";
import { BanknotesIcon } from "../../components/icons/BanknotesIcon";

export default function Documents() {
  const documents = [
    {
      name: "NHIF Document",
      type: "jpg, pdf or png",
    },
    {
      name: "KRA PIN Certificate",
      type: "jpg, pdf or png",
    },
    {
      name: "NSSF Document",
      type: "jpg, pdf or png",
    },
  ];

  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex items-center justify-center mr-4">
            <HeaderTitle fontWeight="bold">Documents </HeaderTitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>
      <ScrollView className="p-4 ">
        <View className="mb-8">
          <Text className="text-lg font-bold mb-4">Legal documents</Text>
          {documents.map((doc, index) => (
            <TouchableOpacity
              key={index}
              className="border border-dashed border-gray-300 rounded-lg p-4 mb-4 items-center"
            >
              <ArrowUpTrayIcon />
              <Text className="font-semibold mt-2">Upload {doc.name}</Text>
              <Text className="text-gray-500 text-sm">
                Tap to upload {doc.type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="mb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold">Bank Details</Text>

            <TouchableOpacity
              onPress={() => router.push("/bank-details")}
              className="bg-primary w-20 h-8 items-center justify-center px-2 py-1 rounded-md"
            >
              <Text
                style={{ fontFamily: "Lexend-SemiBold" }}
                className="text-white text-sm"
              >
                Add
              </Text>
            </TouchableOpacity>

          </View>

          <View className="items-center ">
            <View className="w-24 h-24 rounded-full bg-primary-100 items-center justify-center">
              <BanknotesIcon />
            </View>
            <Text className="text-lg font-semibold mt-4">
              Add your bank details
            </Text>

            <Text className="text-secondary-dark text-center mt-2">

              Your details will be securely stored and will only be used for
              payments
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
