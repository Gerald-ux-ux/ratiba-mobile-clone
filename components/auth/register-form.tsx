import { RegisterRequest } from "@/actions/auth/types";
import CustomBtn from "@/components/common/custom-btn";
import { Input } from "@/components/nativewindui/input";
import { useAuth } from "@/context/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox } from "expo-checkbox";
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
import SelectField from "../common/select-field";

const formSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    gender: z.enum(["MALE", "FEMALE"], {
      required_error: "Please select a gender",
    }),
    password: z.string().min(4, "Password must be at least 4 characters"),
    confirmPassword: z
      .string()
      .min(4, "Password must be at least 4 characters"),
    terms: z.boolean().refine((data) => data, {
      message: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof formSchema>;

export default function RegisterForm() {
  const { doRegister, isLoading } = useAuth();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      phone: "",
      terms: false,
    },
  });

  function onSubmit(data: FormData) {
    console.log("registering", data);
    const item: RegisterRequest = {
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone_number: data.phone,
      gender: data.gender,
      password: data.password,
      confirmed_password: data.confirmPassword,
      role: "user",
      is_active: true,
    };
    doRegister(item);
  }

  console.log(form.formState);
  return (
    <Form {...form}>
      <View className="flex flex-col gap-4">
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>First Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your first name"
                  onChangeText={field.onChange}
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Last Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your last name"
                  onChangeText={field.onChange}
                  value={field.value}
                  autoCapitalize="words"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gender</FormLabel>
              <FormControl>
                <SelectField
                  label="Gender"
                  placeholder="Select your gender"
                  value={field.value}
                  onSelect={field.onChange}
                  options={[
                    { id: "MALE", name: "Male" },
                    { id: "FEMALE", name: "Female" },
                  ]}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone number</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your phone number"
                  onChangeText={field.onChange}
                  value={field.value}
                  keyboardType="phone-pad"
                  autoCapitalize="none"
                  textContentType="telephoneNumber"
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
                  autoCapitalize="none"
                  textContentType="password"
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
              <FormLabel>Repeat your password</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your password"
                  onChangeText={field.onChange}
                  value={field.value}
                  secureTextEntry={true}
                  autoCapitalize="none"
                  textContentType="password"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="terms"
          render={({ field }) => (
            <FormItem className="flex mt-4 flex-row items-center gap-4 w-[90%]">
              <FormControl>
                <Checkbox
                  value={field.value}
                  onValueChange={field.onChange}
                  color="#17937D"
                />
              </FormControl>
              <FormLabel className="text-sm">
                I agree to Ratiba’s{" "}
                <Link href={"/"} asChild>
                  <Text className="text-link">Privacy Policy</Text>
                </Link>{" "}
                and{" "}
                <Link href={"/"} asChild>
                  <Text className="text-link">Terms of Use</Text>
                </Link>
              </FormLabel>
            </FormItem>
          )}
        />

        <CustomBtn
          variant="primary"
          onPress={form.handleSubmit(onSubmit)}
          disabled={!form.formState.isValid || isLoading}
        >
          {isLoading ? "Creating account..." : "Create account"}
        </CustomBtn>

        <Link href={"/login"} asChild>
          <Text className="text-center font-medium text-sm text-link">
            Sign in instead
          </Text>
        </Link>
      </View>
    </Form>
  );
}
