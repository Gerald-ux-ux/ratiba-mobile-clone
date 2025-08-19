import { Text } from "@/components/nativewindui/Text";
import React from "react";
import { View } from "react-native";

type Props = { item: any };

const AgendaListItem = ({ item }: Props) => {
  return (
    <View
      style={{
        shadowColor: "#818181",
        shadowOffset: {
          width: 0,
          height: 5,
        },
        shadowOpacity: 0.36,
        shadowRadius: 6.68,

        elevation: 11,
      }}
      className="flex flex-col gap-2 p-4 box-shadow-md rounded-lg border border-gray-200 my-1"
    >
      <View className="flex-row justify-between">
        <View>
          <Text className="text-orange-400  text-xs">{item.department}</Text>
          <Text fontWeight="SemiBold" className="text-sm">
            {item.startTime} - {item.endTime}
          </Text>
        </View>
        <View className="bg-orange-100 rounded-full flex-row items-center justify-center w-20 h-[21px]">
          <Text fontWeight="SemiBold" className="text-[10px]">
            {item.duration}
          </Text>
        </View>
      </View>
      <Text fontWeight="Medium" className="text-[10px] text-gray-400">
        {item.title}
      </Text>
    </View>
  );
};

export default AgendaListItem;
