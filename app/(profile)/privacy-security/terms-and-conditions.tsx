import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import React, { useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { WebView } from "react-native-webview";

export default function TermsAndConditions() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex items-center justify-center mr-4">
            <HeaderTitle fontWeight="bold">Terms and Conditions</HeaderTitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>
      {isLoading && (
        <ActivityIndicator
          size="large"
          color="#17937D"
          className="absolute self-center top-1/2"
        />
      )}
      <WebView
        source={{ uri: "https://en.wikipedia.org/wiki/Terms_of_service" }}
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={() => setIsLoading(false)}
        style={{ opacity: isLoading ? 0 : 1 }}
      />
    </View>
  );
}
