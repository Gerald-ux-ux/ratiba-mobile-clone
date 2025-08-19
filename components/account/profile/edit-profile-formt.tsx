import CustomBtn from "@/components/common/custom-btn";
import { Input } from "@/components/nativewindui/input";
import { useAuth } from "@/context/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../common/form";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  gender: z.string().min(1, "Gender is required"),
});

type FormData = z.infer<typeof formSchema>;

export default function EditProfileForm() {
  const { user, isLoading } = useAuth();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: user?.first_name || "",
      lastName: user?.last_name || "",
      email: user?.email || "",
      phone: user?.phone_number || "",
      gender: "Male", // Default value, could come from user data
    },
  });

  function onSubmit(data: FormData) {
    router.back();
    console.log("updating profile", data);
    // TODO: Implement updateProfile function in AuthContext
    // updateProfile({
    //   first_name: data.firstName,
    //   last_name: data.lastName,
    //   email: data.email,
    //   phone_number: data.phone,
    //   gender: data.gender,
    // });
  }

  return (
    <Form {...form}>
      <View className="flex flex-col gap-6">
        {/* Profile Picture Section */}
        <View className="items-center mb-6">
          <View className="w-24 h-24 rounded-full bg-[#18ACA1] items-center justify-center mb-4">
            <Text className="text-white text-3xl font-bold">
              {user?.first_name?.charAt(0)}
              {user?.last_name?.charAt(0)}
            </Text>
          </View>
          <TouchableOpacity>
            <Text className="text-black font-medium">
              Change profile picture
            </Text>
          </TouchableOpacity>
        </View>

        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>First name*</FormLabel>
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
              <FormLabel>Last name*</FormLabel>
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
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email address*</FormLabel>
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
              <FormLabel>Phone number*</FormLabel>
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
          name="gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gender*</FormLabel>
              <FormControl>
                <Input
                  placeholder="Select your gender"
                  onChangeText={field.onChange}
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <CustomBtn
          variant="primary"
          onPress={form.handleSubmit(onSubmit)}
          disabled={!form.formState.isValid || isLoading}
          classname="mt-6"
        >
          {isLoading ? "Updating profile..." : "Update profile"}
        </CustomBtn>
      </View>
    </Form>
  );
}
