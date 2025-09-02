import CompletedShifts from "@/components/icons/CompletedShifts";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, View } from "react-native";
import Billable from "../icons/Billable";
import DropedShifts from "../icons/DropedShifts";
import TotalTime from "../icons/TotalTime";

export default function SummarySection() {
  const IconBadge = ({
    colors,
    icon,
  }: {
    colors: [string, string];
    icon: React.ReactNode;
  }) => (
    <LinearGradient
      colors={colors}
      locations={[0, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: 45,
        height: 45,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </LinearGradient>
  );

  const TotalTimeSection = () => {
    return (
      <View className="flex-1  flex-row items-center gap-12 bg-white rounded-2xl p-3">
        <View>
          <View className="flex-row items-center  gap-1">
            <IconBadge colors={["#17B890", "#0D7377"]} icon={<TotalTime />} />
            <View className="flex flex-col ">
              <Text className="text-[#8A8A8A] text-xs">Total time (Week)</Text>
              <Text className="text-xl font-semibold ">52 Hours</Text>
            </View>
          </View>
        </View>

        <View>
          <View className="flex-row items-center  gap-1">
            <Text className="text-[#8A8A8A] text-xs">Total time (Week)</Text>
          </View>
          <Text className="text-xl font-semibold">204 Hours </Text>
        </View>
      </View>
    );
  };

  const Card = ({
    title,
    value,
    icon,
    colors,
  }: {
    title: string;
    value: string;
    icon: React.ReactNode;
    colors: [string, string];
  }) => (
    <View className="flex-1 bg-white rounded-2xl p-3">
      <View className="flex-row items-center  gap-1">
        <IconBadge colors={colors} icon={icon} />
        <View className="flex flex-col">
          <Text className="text-secondary-text text-xs">{title}</Text>
          <Text className="text-xl font-semibold ">{value}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View className="my-4">
      <Text className="text-base font-semibold mb-3">Summary</Text>

      <View className="flex-row gap-3 mb-3">
        <Card
          title="Completed shifts"
          value="12"
          icon={<CompletedShifts color="#fff" />}
          colors={["#17B890", "#0D7377"]}
        />
        <Card
          title="Dropped Shifts"
          value="2"
          icon={<DropedShifts color="#fff" />}
          colors={["#FF4003", "#FF9900"]}
        />
      </View>

      <View className="flex-row gap-3 mb-3">
        <TotalTimeSection />
      </View>

      <View className="bg-white rounded-2xl p-3 ">
        <View className="flex-row items-center gap-3">
          <IconBadge
            colors={["#17B890", "#0D7377"]}
            icon={<Billable color="#fff" />}
          />

          <View className="flex flex-col gap-1">
            <Text className="text-secondary-texts text-xs">
              Billable (Month)
            </Text>
            <View className="flex-row items-center gap-2  ">
              <Text className="text-gray-500  ">KES.</Text>
              <Text className="text-xl font-semibold">204,000.00</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
