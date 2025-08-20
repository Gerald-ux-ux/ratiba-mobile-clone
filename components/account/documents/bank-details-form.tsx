import CustomBtn from "@/components/common/custom-btn";
import { FormField } from "@/components/common/form";
import SelectField from "@/components/common/select-field";
import { Input } from "@/components/nativewindui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { z } from "zod";

const kenyanBanks = [
  { id: "kcb", name: "KCB Bank Kenya" },
  { id: "equity", name: "Equity Bank Kenya" },
  { id: "coop", name: "Co-operative Bank of Kenya" },
  { id: "scb", name: "Standard Chartered Bank Kenya" },
  { id: "absa", name: "Absa Bank Kenya" },
  { id: "ncba", name: "NCBA Bank Kenya" },
  { id: "dtb", name: "Diamond Trust Bank Kenya" },
];

const bankDetailsSchema = z.object({
  bank_name: z.string().min(1, "Please select a bank"),
  account_name: z.string().min(1, "Account name is required"),
  account_number: z.string().min(1, "Account number is required"),
});

type BankDetailsFormValues = z.infer<typeof bankDetailsSchema>;

export default function BankDetailsForm() {
  const { control, handleSubmit } = useForm<BankDetailsFormValues>({
    resolver: zodResolver(bankDetailsSchema),
    defaultValues: {
      bank_name: "",
      account_name: "",
      account_number: "",
    },
  });

  const onSubmit = (data: BankDetailsFormValues) => {
    router.back();
    console.log(data);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <View className="flex-1 justify-between">
        <View>
          <View className="mb-4">
            <Text className="text-base mb-2">Bank name</Text>
            <FormField
              control={control}
              name="bank_name"
              render={({ field }) => {
                const selectedBankName =
                  kenyanBanks.find((bank) => bank.id === field.value)?.name ||
                  "";
                return (
                  <SelectField
                    label="Bank"
                    options={kenyanBanks}
                    value={selectedBankName}
                    onSelect={field.onChange}
                    placeholder="Select your bank"
                  />
                );
              }}
            />
          </View>
          <View className="mb-4">
            <Text className="text-base mb-2">Account name</Text>
            <FormField
              control={control}
              name="account_name"
              render={({ field }) => (
                <Input
                  value={field.value}
                  onChangeText={field.onChange}
                  placeholder="Enter your account name"
                  keyboardType="default"
                  returnKeyType="next"
                />
              )}
            />
          </View>
          <View>
            <Text className="text-base mb-2">Account number</Text>
            <FormField
              control={control}
              name="account_number"
              render={({ field }) => (
                <Input
                  value={field.value}
                  onChangeText={field.onChange}
                  placeholder="Enter your account number"
                  keyboardType="numeric"
                  returnKeyType="done"
                  onSubmitEditing={handleSubmit(onSubmit)}
                />
              )}
            />
          </View>
        </View>
        <View className="mb-6">
          <CustomBtn onPress={handleSubmit(onSubmit)}>Save details</CustomBtn>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
