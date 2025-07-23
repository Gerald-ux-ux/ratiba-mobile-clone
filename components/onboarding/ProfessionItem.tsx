import React from "react";
import { Pressable, Text } from "react-native";

type Props = {
  title: string;
  id: string;
  onSelect: (id: string) => void;
};

const ProfessionItem = ({ title, id, onSelect }: Props) => {
  return (
    <Pressable
      className="border-b border-gray-200 py-4 px-8"
      onPress={() => onSelect(id)}
    >
      <Text className=" text-black my-1">{title}</Text>
    </Pressable>
  );
};

export default ProfessionItem;
