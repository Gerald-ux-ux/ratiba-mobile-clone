import AgendaListItem from "@/components/calendar/AgendaListItem";
import {
  GradientHeader,
  HeaderLeft,
  HeaderRight,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
} from "@/components/GradientHeader";
import { useDrawer } from "@/hooks/useDrawer";
import { fetchShifts } from "@/lib/services/shifts";
import { ShiftItem, ShiftSection } from "@/lib/types/shifts";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import { SectionList, Text, TouchableOpacity, View } from "react-native";
import { Bars3Icon, ChevronRightIcon } from "react-native-heroicons/outline";

export default function Shifts() {
  const { openDrawer } = useDrawer();
  const [sections, setSections] = useState<ShiftSection[]>([]);
  const LEFT_COL_WIDTH = 50;
  useEffect(() => {
    fetchShifts().then((s) => {
      setSections(s);
    });
  }, []);
  return (
    <View className="bg-[#F7F9FB] flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft className="flex flex-row items-center gap-4">
            <TouchableOpacity onPress={openDrawer}>
              <Bars3Icon color="white" size={44} />
            </TouchableOpacity>

            <View>
              <HeaderTitle className="text-white">
                {format(new Date(), "MMMM")}
              </HeaderTitle>
              <View className="flex  flex-row  gap-2 justify-center items-center">
                <HeaderSubtitle>{format(new Date(), "eeee do")}</HeaderSubtitle>
                <ChevronRightIcon
                  className="text-white"
                  height={14}
                  color="#fff"
                  width={14}
                />
              </View>
            </View>
          </HeaderLeft>

          <HeaderRight className="">
            <TouchableOpacity className="bg-white px-3 py-2 rounded-full">
              <Text
                style={{ fontFamily: "Lexend-SemiBold" }}
                className="text-primary text-sm"
              >
                Book shift
              </Text>
            </TouchableOpacity>
          </HeaderRight>
        </HeaderRow>
      </GradientHeader>

      <View className="flex-1 px-4 ">
        <SectionList
          sections={sections.map((s) => ({ title: s.dateISO, data: s.items }))}
          keyExtractor={(item: ShiftItem) => item.id}
          stickySectionHeadersEnabled={false}
          ItemSeparatorComponent={() => <View className="h-3" />}
          SectionSeparatorComponent={() => <View className="h-3" />}
          ListHeaderComponent={<View className="h-3" />}
          renderItem={({ item, index, section }) => (
            <View className="flex-row ">
              <View style={{ width: LEFT_COL_WIDTH }} className="items-center">
                {index === 0 ? (
                  <>
                    <Text className="text-xs text-gray-500">
                      {format(
                        new Date(section.title as string),
                        "EEE"
                      ).toUpperCase()}
                    </Text>
                    <Text className="text-xl font-semibold">
                      {format(new Date(section.title as string), "d")}
                    </Text>
                  </>
                ) : null}
              </View>
              <View className="flex-1">
                <AgendaListItem item={item} />
              </View>
            </View>
          )}
          ListFooterComponent={<View className="h-2" />}
        />
      </View>
    </View>
  );
}
