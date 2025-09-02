import {
  useCreateProfileMutation,
  useGetIndustries,
  useGetProfessionTypes,
  useGetProfessions,
  useGetSpecialties,
  useGetSubSpecialties,
} from "@/actions/onboarding/mutations";
import {
  industryFormSchema,
  type IndustryFormValues,
} from "@/actions/onboarding/schemas";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/common/form";
import SelectField from "@/components/common/select-field";
import { Input } from "@/components/nativewindui/input";
import { useIndustryStore } from "@/store/industry";
import { useOnboardingStore } from "@/store/onboarding";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router } from "expo-router";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { ScrollView, Text, View } from "react-native";
import { ChevronDownIcon } from "react-native-heroicons/outline";
import { notify } from "react-native-notificated";
import CustomBtn from "../common/custom-btn";

export default function IndustrySelectionForm() {
  const { formData, updateIndustrySelection, updateIndustrySelectionField } =
    useOnboardingStore();
  const { industries, setIndustries, setSpecialties } = useIndustryStore();

  const { mutate, isPending } = useCreateProfileMutation();

  const form = useForm<IndustryFormValues>({
    resolver: zodResolver(industryFormSchema),
    defaultValues: {
      industry: formData.industrySelection.industry,
      professionType: formData.industrySelection.professionType,
      medicalPersonnel: formData.industrySelection.medicalPersonnel,
      specialty: formData.industrySelection.specialty,
      subSpecialty: formData.industrySelection.subSpecialty,
      registrationNumber: formData.industrySelection.registrationNumber,
    },
  });

  // Watch form values for progressive revelation
  const watchedIndustry = form.watch("industry");
  const watchedProfessionType = form.watch("professionType");
  const watchedMedicalPersonnel = form.watch("medicalPersonnel");
  const watchedSpecialty = form.watch("specialty");

  // API calls
  const { data: industriesData, isLoading: isLoadingIndustries } =
    useGetIndustries({ enabled: industries.length === 0 });
  const { data: professionTypesData, isLoading: isLoadingProfessionTypes } =
    useGetProfessionTypes(watchedIndustry?.id || "");
  const { data: professionsData, isLoading: isLoadingProfessions } =
    useGetProfessions(
      watchedProfessionType?.id || "",
      !!watchedProfessionType?.id
    );
  const { data: specialtiesData, isLoading: isLoadingSpecialties } =
    useGetSpecialties(
      watchedMedicalPersonnel?.id || "",
      !!watchedMedicalPersonnel?.id
    );
  const { data: subSpecialtiesData, isLoading: isLoadingSubSpecialties } =
    useGetSubSpecialties(watchedSpecialty?.id || "");

  const displayIndustries = industries || [];
  const displayProfessionTypes = professionTypesData || [];
  const displayProfessions = professionsData || [];
  const displaySpecialties = specialtiesData || [];
  const displaySubSpecialties = subSpecialtiesData || [];

  // Sync form with store data
  useEffect(() => {
    form.reset({
      industry: formData.industrySelection.industry,
      professionType: formData.industrySelection.professionType,
      medicalPersonnel: formData.industrySelection.medicalPersonnel,
      specialty: formData.industrySelection.specialty,
      subSpecialty: formData.industrySelection.subSpecialty,
      registrationNumber: formData.industrySelection.registrationNumber,
    });
  }, [formData.industrySelection, form]);

  useEffect(() => {
    if (industries.length === 0 && industriesData) {
      setIndustries(industriesData || []);
    }
  }, [industriesData, industries, setIndustries]);

  useEffect(() => {
    if (specialtiesData) {
      setSpecialties(specialtiesData || []);
    }
  }, [specialtiesData, setSpecialties]);

  // Progressive revelation logic
  const showProfessionType = !!watchedIndustry?.name;
  const showMedicalPersonnel =
    showProfessionType && !!watchedProfessionType?.name;
  const showSpecialty = showMedicalPersonnel && !!watchedMedicalPersonnel?.name;
  const showSubSpecialty =
    showSpecialty &&
    !isLoadingSubSpecialties &&
    !!subSpecialtiesData &&
    subSpecialtiesData.length > 0;
  const showRegistrationNumber =
    (showSubSpecialty && !!form.watch("subSpecialty")?.name) ||
    (showSpecialty &&
      !isLoadingSubSpecialties &&
      (!subSpecialtiesData || subSpecialtiesData.length === 0));

  const handleSubmit = async (formData: IndustryFormValues) => {
    mutate(formData, {
      onSuccess: (data) => {
        console.log("data", data);
        updateIndustrySelection(formData);
        router.push("/(onboarding)/onboarding-complete");
      },

      //Update error type
      onError: (error: any) => {
        notify("error", {
          params: {
            title: "Error",
            description: error?.response?.data?.message || "An error occurred",
          },
        });
      },
    });
  };

  const isFormValid = form.formState.isValid;

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1 p-4">
        <View className="flex-1 flex-col gap-6">
          <Form {...form}>
            {/* Industry Selection */}
            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Industry <Text className="text-red-500">*</Text>
                  </FormLabel>
                  <FormControl>
                    <View className="relative">
                      <SelectField
                        label="Industry"
                        isLoading={isLoadingIndustries}
                        placeholder="Select industry"
                        value={field.value?.name || ""}
                        onSelect={(id) => {
                          const selectedIndustry = displayIndustries?.find(
                            (i) => i.id === id
                          );

                          if (selectedIndustry) {
                            field.onChange(selectedIndustry);
                            updateIndustrySelectionField(
                              "industry",
                              selectedIndustry
                            );
                            // Clear dependent fields
                            form.setValue("professionType", {
                              name: "",
                              id: "",
                            });
                            form.setValue("medicalPersonnel", {
                              name: "",
                              id: "",
                            });
                            form.setValue("specialty", { name: "", id: "" });
                            form.setValue("subSpecialty", {
                              name: "",
                              id: "",
                            });
                            form.setValue("registrationNumber", "");
                          }
                        }}
                        options={
                          displayIndustries?.map((i) => ({
                            id: i.id,
                            name: i.name,
                          })) || []
                        }
                        isRequired={true}
                        isVisible={true}
                      />
                      <View className="absolute right-3 top-3">
                        <ChevronDownIcon size={20} color="#9CA3AF" />
                      </View>
                    </View>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Profession Type - Only show after industry is selected */}
            {showProfessionType && (
              <FormField
                control={form.control}
                name="professionType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Type of profession <Text className="text-red-500">*</Text>
                    </FormLabel>
                    <FormControl>
                      <View className="relative">
                        <SelectField
                          label="Type of profession"
                          isLoading={isLoadingProfessionTypes}
                          placeholder="Select type of profession"
                          value={field.value?.name || ""}
                          onSelect={(id) => {
                            const selectedProfessionType =
                              displayProfessionTypes?.find((p) => p.id === id);

                            if (selectedProfessionType) {
                              field.onChange(selectedProfessionType);
                              updateIndustrySelectionField(
                                "professionType",
                                selectedProfessionType
                              );
                              // Clear dependent fields
                              form.setValue("medicalPersonnel", {
                                name: "",
                                id: "",
                              });
                              form.setValue("specialty", { name: "", id: "" });
                              form.setValue("subSpecialty", {
                                name: "",
                                id: "",
                              });
                              form.setValue("registrationNumber", "");
                            }
                          }}
                          options={
                            displayProfessionTypes?.map((p) => ({
                              id: p.id,
                              name: p.name,
                            })) || []
                          }
                          isRequired={true}
                          isVisible={true}
                        />
                        <View className="absolute right-3 top-3">
                          <ChevronDownIcon size={20} color="#9CA3AF" />
                        </View>
                      </View>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Medical Personnel - Only show after profession type is selected */}
            {showMedicalPersonnel && (
              <FormField
                control={form.control}
                name="medicalPersonnel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Medical Personnel <Text className="text-red-500">*</Text>
                    </FormLabel>
                    <FormControl>
                      <View className="relative">
                        <SelectField
                          label="Medical Personnel"
                          isLoading={isLoadingProfessions}
                          placeholder="Select medical personnel"
                          value={field.value?.name || ""}
                          onSelect={(id) => {
                            const selectedProfession = displayProfessions?.find(
                              (p) => p.id === id
                            );
                            if (selectedProfession) {
                              field.onChange(selectedProfession);
                              updateIndustrySelectionField(
                                "medicalPersonnel",
                                selectedProfession
                              );
                              // Clear dependent fields
                              form.setValue("specialty", { name: "", id: "" });
                              form.setValue("subSpecialty", {
                                name: "",
                                id: "",
                              });
                              form.setValue("registrationNumber", "");
                            }
                          }}
                          options={
                            displayProfessions?.map((p) => ({
                              id: p.id,
                              name: p.name,
                            })) || []
                          }
                          isRequired={true}
                          isVisible={true}
                        />
                        <View className="absolute right-3 top-3">
                          <ChevronDownIcon size={20} color="#9CA3AF" />
                        </View>
                      </View>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Specialty - Only show after medical personnel is selected */}
            {showSpecialty && (
              <FormField
                control={form.control}
                name="specialty"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Specialty <Text className="text-red-500">*</Text>
                    </FormLabel>
                    <FormControl>
                      <View className="relative">
                        <SelectField
                          label="Specialty"
                          isLoading={isLoadingSpecialties}
                          placeholder="Select specialty"
                          value={field.value?.name || ""}
                          onSelect={(id) => {
                            const selectedSpecialty = displaySpecialties?.find(
                              (s) => s.id === id
                            );
                            if (selectedSpecialty) {
                              field.onChange(selectedSpecialty);
                              updateIndustrySelectionField(
                                "specialty",
                                selectedSpecialty
                              );
                              // Clear dependent field
                              form.setValue("subSpecialty", {
                                name: "",
                                id: "",
                              });
                              form.setValue("registrationNumber", "");
                            }
                          }}
                          options={
                            displaySpecialties?.map((s) => ({
                              id: s.id,
                              name: s.name,
                            })) || []
                          }
                          isRequired={true}
                          isVisible={true}
                          isSpecialty={true}
                        />
                      </View>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Sub-specialty - Only show after specialty is selected */}
            {showSubSpecialty && (
              <FormField
                control={form.control}
                name="subSpecialty"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Sub-specialty <Text className="text-red-500">*</Text>
                    </FormLabel>
                    <FormControl>
                      <View className="relative">
                        <SelectField
                          label="Sub-specialty"
                          isLoading={isLoadingSubSpecialties}
                          placeholder="Select sub-specialty"
                          value={field.value?.name || ""}
                          onSelect={(id) => {
                            const selectedSubSpecialty =
                              displaySubSpecialties?.find((s) => s.id === id);
                            if (selectedSubSpecialty) {
                              field.onChange(selectedSubSpecialty);
                              updateIndustrySelectionField(
                                "subSpecialty",
                                selectedSubSpecialty
                              );
                              // Clear dependent field
                              form.setValue("registrationNumber", "");
                            }
                          }}
                          options={
                            displaySubSpecialties?.map((s) => ({
                              id: s.id,
                              name: s.name,
                            })) || []
                          }
                          isRequired={true}
                          isVisible={true}
                          isSubSpecialty={true}
                          specialtyId={watchedSpecialty?.id}
                        />
                      </View>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Registration Number - Only show after specialty is selected */}
            {showRegistrationNumber && (
              <FormField
                control={form.control}
                name="registrationNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Registration Number{" "}
                      <Text className="text-red-500">*</Text>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your registration number"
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
            )}
          </Form>
        </View>
      </ScrollView>

      <View className="p-4 mb-4 flex-col gap-4">
        <CustomBtn
          variant="primary"
          onPress={form.handleSubmit(handleSubmit)}
          disabled={!isFormValid || isPending}
          isLoading={isPending}
        >
          Save
        </CustomBtn>

        <Link href="/(onboarding)/personal-details" asChild>
          <CustomBtn
            variant="plain"
            onPress={() => {
              router.back();
            }}
          >
            <Text className="text-primary">Previous</Text>
          </CustomBtn>
        </Link>
      </View>
    </View>
  );
}
