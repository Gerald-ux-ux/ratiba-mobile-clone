import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { MagnifyingGlassIcon } from "react-native-heroicons/outline";
import { z } from "zod";
import { Input } from "../nativewindui/input";
import { Form, FormControl, FormField, FormItem } from "./form";

type Props = {
  placeHolder: string;
  value?: string;
  onChangeText?: (text: string) => void;
};

const formSchema = z.object({
  value: z.string(),
});

type SearchFormValues = z.infer<typeof formSchema>;

export default function SearchBar({ placeHolder, value, onChangeText }: Props) {
  const form = useForm<SearchFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      value: "",
    },
  });

  // If external props are provided, use them; otherwise use internal form
  if (value !== undefined && onChangeText) {
    return (
      <View className="flex-row items-center gap-2 rounded-lg border border-secondary px-3 py-1">
        <MagnifyingGlassIcon color="gray" />
        <Input
          style={{ fontFamily: "Lexend-Light" }}
          placeholder={placeHolder}
          onChangeText={onChangeText}
          value={value}
          className="flex-1 border-0 font-light"
        />
      </View>
    );
  }

  // Fallback to internal form for backward compatibility
  return (
    <View>
      <Form {...form}>
        <FormField
          control={form.control}
          name="value"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <View className="flex-row items-center gap-2 rounded-lg border border-secondary px-3 py-1">
                  <MagnifyingGlassIcon color="gray" />
                  <Input
                    style={{ fontFamily: "Lexend-Light" }}
                    placeholder={placeHolder}
                    onChangeText={field.onChange}
                    value={field.value}
                    className="flex-1 border-0 font-light"
                  />
                </View>
              </FormControl>
            </FormItem>
          )}
        />
      </Form>
    </View>
  );
}
