import CustomBtn from "@/components/common/custom-btn";
import { Input } from "@/components/nativewindui/input";
import { useAuth } from "@/context/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../common/form";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(4, "Password must be at least 8 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function LoginForm() {
  const { doLogin, isLoading } = useAuth();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: FormData) {
    console.log("logging in");
    await doLogin(data.email, data.password);
  }

  console.log(form.formState);
  return (
    <Form {...form}>
      <View className="flex flex-col gap-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Enter your email address</FormLabel>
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

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Enter your password</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your password"
                  onChangeText={field.onChange}
                  value={field.value}
                  secureTextEntry={true}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Link href={"/(auth)/reset-email"}>
          <Text className="text-right font-medium text-sm text-link">
            Forgot password?
          </Text>
        </Link>

        <CustomBtn
          variant="primary"
          onPress={form.handleSubmit(onSubmit)}
          disabled={!form.formState.isValid || isLoading}
        >
          {isLoading ? "Logging in..." : "Log in"}
        </CustomBtn>

        <Link href={"/register"} asChild>
          <Text className="text-center font-medium text-sm text-link">
            Create account
          </Text>
        </Link>
      </View>
    </Form>
  );
}
