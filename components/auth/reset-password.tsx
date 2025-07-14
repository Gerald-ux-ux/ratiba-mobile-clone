import CustomBtn from "@/components/common/custom-btn";
import { Input } from "@/components/nativewindui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "../common/form";

const formSchema = z
  .object({
    password: z.string({
      message: "Password is required",
    }),

    confirmPassword: z.string({
      message: "Confirm password is required",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof formSchema>;

export default function ResetPassword() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(data: FormData) {
    console.log(data);
    setTimeout(() => {
      router.push("/(auth)/reset-success" as any);
    }, 2000);
  }

  return (
    <Form {...form}>
      <View className="flex flex-col gap-6">
        <FormItem>
          <FormLabel>Create Password</FormLabel>
          <FormControl>
            <Input
              placeholder="Enter your new password"
              secureTextEntry={true}
              onChangeText={(text) => form.setValue("password", text)}
              value={form.watch("password")}
            />
          </FormControl>
          <FormMessage />
        </FormItem>

        <FormItem>
          <FormLabel>Confirm Password</FormLabel>
          <FormControl>
            <Input
              placeholder="Confirm your new password"
              secureTextEntry={true}
              onChangeText={(text) => form.setValue("confirmPassword", text)}
              value={form.watch("confirmPassword")}
            />
          </FormControl>
          <FormMessage />
        </FormItem>

        <CustomBtn
          variant="primary"
          onPress={form.handleSubmit(onSubmit)}
          disabled={!form.formState.isValid}
        >
          Reset password
        </CustomBtn>

        <Link href={"/login"} asChild>
          <Text className="text-center font-semibold text-sm text-link">
            Back to login
          </Text>
        </Link>
      </View>
    </Form>
  );
}
