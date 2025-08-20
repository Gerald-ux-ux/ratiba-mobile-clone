import CustomBtn from "@/components/common/custom-btn";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/common/form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { Text, TextInput, View } from "react-native";
import { z } from "zod";

const formSchema = z.object({
  reason: z.string().min(1, "Reason is required"),
});

type FormData = z.infer<typeof formSchema>;

export default function DeleteAccountForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reason: "",
    },
  });

  async function onSubmit(data: FormData) {
    console.log("deleting account", data);
    // TODO: handle account deletion logic
  }

  return (
    <Form {...form}>
      <View className="flex-1 mb-4 justify-between">
        <View className="flex flex-col gap-y-4">
          <View>
            <Text className="text-xl font-bold">Delete account</Text>
            <Text className="text-gray-500 mt-1">
              Are you sure you want to delete your Ratiba account, this action
              cannot be undone.
            </Text>
          </View>
          <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <TextInput
                    placeholder="Add a reason"
                    onChangeText={field.onChange}
                    value={field.value}
                    multiline
                    placeholderTextColor="#CFCFCF"
                    numberOfLines={4}
                    textAlignVertical="top"
                    className="border  border-secondary rounded-md p-2 h-24"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </View>
        <View className="">
          <CustomBtn
            variant="destructive"
            onPress={form.handleSubmit(onSubmit)}
            disabled={!form.formState.isValid}
          >
            Delete account
          </CustomBtn>
        </View>
      </View>
    </Form>
  );
}
