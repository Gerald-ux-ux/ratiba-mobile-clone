import {
  basicDetailsFormSchema,
  type BasicDetailsFormValues,
} from '@/actions/onboarding/schemas';
import CustomBtn from '@/components/common/custom-btn';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/common/form';
import { Input } from '@/components/nativewindui/input';
import { useOnboardingStore } from '@/store/onboarding';
import { zodResolver } from '@hookform/resolvers/zod';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Link, router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Pressable, ScrollView, Text, View } from 'react-native';

export default function BasicDetailsForm() {
  const { formData, updateBasicDetails, canProceed } = useOnboardingStore();
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);

  const form = useForm<BasicDetailsFormValues>({
    resolver: zodResolver(basicDetailsFormSchema),
    defaultValues: {
      nationalIdNumber: formData.basicDetails.nationalIdNumber,
      dateOfBirth: formData.basicDetails.dateOfBirth,
      location: formData.basicDetails.location,
    },
  });

  // Sync form with store data
  useEffect(() => {
    form.reset({
      nationalIdNumber: formData.basicDetails.nationalIdNumber,
      dateOfBirth: formData.basicDetails.dateOfBirth,
      location: formData.basicDetails.location,
    });
  }, [formData.basicDetails, form]);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Select your date of birth';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const handleSubmit = async (data: BasicDetailsFormValues) => {
    updateBasicDetails(data);
    // Navigate to next step
    router.push('/(onboarding)/profession-details');
  };

  const isFormValid = form.formState.isValid && canProceed();
  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1 p-4">
        <View className="flex-1 flex-col gap-6">
          <Form {...form}>
            <FormField
              control={form.control}
              name="nationalIdNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>National ID Number</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your national ID number"
                      onChangeText={field.onChange}
                      value={field.value}
                      keyboardType="numeric"
                      autoCapitalize="none"
                      textContentType="none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="dateOfBirth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date of Birth</FormLabel>
                  <FormControl>
                    <Pressable
                      className="border border-[#A3A3A3] rounded-[4px] p-2 w-full justify-center items-start"
                      onPress={() => {
                        setIsDatePickerVisible(true);
                      }}
                    >
                      <Text className="text-gray-500 text-sm">
                        {formatDate(field.value)}
                      </Text>
                    </Pressable>
                  </FormControl>
                  <FormMessage />
                  {isDatePickerVisible && (
                    <DateTimePicker
                      accentColor="#000"
                      mode="date"
                      value={field.value ? new Date(field.value) : new Date()}
                      onChange={(_, selectedDate) => {
                        if (selectedDate) {
                          field.onChange(
                            selectedDate.toISOString().split('T')[0]
                          );
                        }
                        setIsDatePickerVisible(false);
                      }}
                      onTouchCancel={() => {
                        setIsDatePickerVisible(false);
                      }}
                    />
                  )}
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your location"
                      value={field.value?.address || ''}
                      onChangeText={text => {
                        field.onChange({
                          address: text,
                          latitude: 0,
                          longitude: 0,
                          place_id: '',
                        });
                      }}
                      keyboardType="default"
                      autoCapitalize="none"
                      textContentType="none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Form>
        </View>
      </ScrollView>

      <View className="p-4 mb-8 flex-col gap-4">
        <Link href="/(onboarding)/profession-details" asChild>
          <CustomBtn
            variant="primary"
            onPress={form.handleSubmit(handleSubmit)}
            disabled={!isFormValid}
          >
            Next
          </CustomBtn>
        </Link>

        <Link href="/(onboarding)" asChild>
          <CustomBtn
            variant="plain"
            onPress={() => {
              router.back()
            }}
          >
            <Text className="text-primary">Previous</Text>
          </CustomBtn>
        </Link>
      </View>
    </View>
  )
}
