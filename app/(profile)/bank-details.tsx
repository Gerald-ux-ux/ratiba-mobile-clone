import BankDetailsForm from "@/components/account/documents/bank-details-form";
import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import React from "react";
import { View } from "react-native";

export default function BankDetails() {
  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex items-center justify-center mr-4">
            <HeaderTitle fontWeight="bold">Add Bank Details</HeaderTitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>
      <View className="flex-1 p-6">
        <BankDetailsForm />
      </View>
    </View>
  );
}
