import { GradientHeader } from "@/components/GradientHeader";
import CheckIcon from "@/components/icons/CheckIcon";
import { Button } from "@/components/nativewindui/button";
import { Text } from "@/components/nativewindui/Text";
import { Link } from "expo-router";
import React from "react";
import { View } from "react-native";

type Props = {};

const index = (props: Props) => {
  return (
    <View className="flex-1 bg-white">
      <GradientHeader
        title="Congratulations!"
        subtitle="You are all set!"
        fontWeight="bold"
      />
      <View className="flex-1 items-center justify-start p-8 gap-2">
        <CheckIcon />
        <Text fontWeight="Medium" className="text-lg">
          You are all set!
        </Text>
        <Text className="text-[#666] text-sm text-center mb-4">
          You can now start using the app to find and connect with other
          professionals.
        </Text>
        <Link href="/" asChild>
          <Button className="w-1/2">
            <Text
              className="text-white text-sm text-center"
              fontWeight="SemiBold"
            >
              Go Home
            </Text>
          </Button>
        </Link>
      </View>
    </View>
  );
};

export default index;
