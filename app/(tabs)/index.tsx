import AgendaListItem from "@/components/calendar/AgendaListItem";
import HomeGradientHeader from "@/components/home/home-gradient-header";
import SummarySection from "@/components/home/summary-section";
import { ShiftHorizontalCard } from "@/components/shifts/shift-horizontal-card";
import {
  fetchShifts,
  getTodayShifts,
  getTomorrowShifts,
} from "@/lib/services/shifts";
import { ShiftItem } from "@/lib/types/shifts";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRightIcon } from "react-native-heroicons/outline";

export default function Index() {
  const [today, setToday] = useState<ShiftItem[]>([]);
  const [tomorrow, setTomorrow] = useState<ShiftItem[]>([]);

  useEffect(() => {
    fetchShifts().then((sections) => {
      setToday(getTodayShifts(sections));
      setTomorrow(getTomorrowShifts(sections));
    });
  }, []);

  return (
    <SafeAreaView edges={["bottom"]} className="flex-1 bg-[#F7F9FB] ">
      <HomeGradientHeader />
      <FlatList
        data={today}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AgendaListItem item={item} />}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
        ItemSeparatorComponent={() => <View className="h-3" />}
        ListHeaderComponent={
          <View className="mt-4">
            <Text className="text-base font-semibold ">
              Today&apos;s shifts
            </Text>
          </View>
        }
        ListEmptyComponent={() => (
          <View className="my-4">
            <Text className="text-gray-400">No shifts for today</Text>
          </View>
        )}
        ListFooterComponent={
          <>
            <View className="mt-3">
              <LinearGradient
                colors={["#FFC727", "#EF9920"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  borderRadius: 16,
                  padding: 16,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <View style={{ flex: 1, paddingRight: 16 }}>
                  <Text className="text-black font-semibold ">
                    Book and track your shifts{"\n"}instantly
                  </Text>
                  <TouchableOpacity
                    accessibilityRole="button"
                    className="mt-3 self-start bg-white rounded-full px-4 py-2 flex-row items-center"
                  >
                    <Text className="text-[#D97706] mr-1">Book now</Text>
                    <ChevronRightIcon color="#D97706" size={18} />
                  </TouchableOpacity>
                </View>
                <Image
                  source={require("@/assets/images/calendar/calender.png")}
                  style={{ width: 50, height: 50, resizeMode: "contain" }}
                />
              </LinearGradient>
            </View>

            <View className="my-4">
              <Text className="text-base font-semibold mb-2">
                Tomorrow&apos;s shifts
              </Text>
              <FlatList
                data={tomorrow}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <ShiftHorizontalCard item={item} />}
                horizontal
                showsHorizontalScrollIndicator={false}
              />
            </View>

            <SummarySection />
          </>
        }
      />
    </SafeAreaView>
  );
}
