import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { z } from "zod";

import { forgotPassword } from "@/actions/auth/actions";
import { Link } from "expo-router";
import { useNotifications } from "react-native-notificated";
import CustomBtn from "../common/custom-btn";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../common/form";
import { Input } from "../nativewindui/input";
import { Text } from "../nativewindui/Text";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
});

type FormData = z.infer<typeof formSchema>;

export function ForgotPassword() {
  const { notify } = useNotifications();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  function handleSubmit(values: FormData) {
    console.log("Form submitted:", values);
    forgotPassword(values.email)
      .then((res) => {
        console.log(res);
        notify("success", {
          params: {
            title: "Password reset email sent",
            description: "Please check your email for a password reset link",
          },
        });
      })
      .catch(() => {
        notify("error", {
          params: {
            title: "You cannot reset your password",
            description: "Please contact support",
          },
        });
      });
    // setTimeout(() => {
    //   router.push("/reset-success" as any);
    // }, 2000);
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="mt-4 p-4">
          <Form {...form}>
            <View className="flex flex-col gap-8 w-full">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email address</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your email address"
                        onChangeText={field.onChange}
                        value={field.value}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        textContentType="emailAddress"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <CustomBtn
                variant="primary"
                disabled={!form.formState.isValid}
                onPress={form.handleSubmit(handleSubmit)}
              >
                Continue
              </CustomBtn>

              <Link href={"/login"} asChild>
                <Text className="text-center font-semibold text-sm text-link">
                  Back to login
                </Text>
              </Link>
            </View>
          </Form>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
