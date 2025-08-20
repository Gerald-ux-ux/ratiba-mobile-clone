import CustomBtn from "@/components/common/custom-btn";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/common/form";
import { Input } from "@/components/nativewindui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { z } from "zod";

const formSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof formSchema>;

export default function ResetPasswordForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: FormData) {
    console.log("updating password", data);
    router.back();
    // TODO: handle password update logic
  }

  return (
    <Form {...form}>
      <View className="flex-1 justify-between">
        <View className="flex flex-col gap-y-12">
          <View className="gap-y-6">
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current password*</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your current password"
                      onChangeText={field.onChange}
                      value={field.value}
                      secureTextEntry={true}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </View>

          <View className="gap-y-4">
            <FormLabel className="text-lg font-bold">
              Setup new password
            </FormLabel>
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Create new password*</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your new password"
                      onChangeText={field.onChange}
                      value={field.value}
                      secureTextEntry={true}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm new password*</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Repeat your new password"
                      onChangeText={field.onChange}
                      value={field.value}
                      secureTextEntry={true}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </View>
        </View>
        <View className="my-6">
          <CustomBtn
            variant="primary"
            onPress={form.handleSubmit(onSubmit)}
            disabled={!form.formState.isValid}
          >
            Update password
          </CustomBtn>
        </View>
      </View>
    </Form>
  );
}
