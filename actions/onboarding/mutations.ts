import { useMutation, useQuery } from "@tanstack/react-query";
import { GET, POST } from "../apiMethods";
import { BasicDetailsFormValues, IndustryFormValues } from "./schemas";
import type {
  Industry,
  Profession,
  ProfessionType,
  Specialty,
  SubSpecialty,
} from "./types";

// Define the structure of the API payload
interface BasicDetailsPayload {
  national_id: string;
  date_of_birth: string;
  location: string;
}

export const useUpdateUserBasicDetails = () => {
  return useMutation({
    mutationFn: async (data: BasicDetailsFormValues) => {
      const payload: BasicDetailsPayload = {
        national_id: data.nationalIdNumber,
        date_of_birth: data.dateOfBirth,
        location: data.location.address,
      };

      const response = await POST("/users/basic-details", payload);
      return response.data;
    },
  });
};

export function useCreateProfileMutation() {
  return useMutation({
    mutationFn: async (data: IndustryFormValues) => {
      const payload = {
        industry_id: data.industry.id,
        profession_type_id: data.professionType.id,
        profession_id: data.medicalPersonnel.id,
        specialty_id: data.specialty.id,
        sub_specialty_id: data.subSpecialty.id,
        registration_number: data.registrationNumber,
      };
      const res = await POST("/industry/user-industries/", payload);
      return res.data;
    },
  });
}

export function useGetUserIndustriesQuery(userId: string) {
  return useQuery<Industry[]>({
    queryKey: ["user-industries", userId],
    queryFn: async () => {
      const res = await GET(`/industry/user-industries/${userId}`, true);
      return res.data as Industry[];
    },
    enabled: !!userId,
  });
}

export function useGetIndustries(options?: { enabled?: boolean }) {
  return useQuery<Industry[]>({
    queryKey: ["industries"],
    queryFn: async () => {
      const res = await GET("/industry/industries", true);
      return res.data as Industry[];
    },
    enabled: options?.enabled ?? true,
  });
}

export function useGetProfessionTypes(industryId: string) {
  return useQuery<ProfessionType[]>({
    queryKey: ["profession-types", industryId],
    queryFn: async () => {
      const res = await GET(
        `/industry/industries/${industryId}/profession-types`,
        true
      );
      return res.data as ProfessionType[];
    },
    enabled: !!industryId,
  });
}

export function useGetProfessions(professionTypeId: string, enabled: boolean) {
  return useQuery<Profession[]>({
    queryKey: ["professions", professionTypeId],
    queryFn: async () => {
      const res = await GET(
        `/industry/profession-types/${professionTypeId}/professions`,
        true
      );
      return res.data as Profession[];
    },
    enabled: enabled ?? true,
  });
}

export function useGetSpecialties(professionId: string, enabled: boolean) {
  return useQuery<Specialty[]>({
    queryKey: ["specialties", professionId],
    queryFn: async () => {
      const res = await GET(
        `/industry/professions/${professionId}/specialties`,
        true
      );

      return res.data as Specialty[];
    },
    enabled: enabled ?? true,
  });
}

export function useGetSubSpecialties(specialtyId: string) {
  return useQuery<SubSpecialty[]>({
    queryKey: ["sub-specialties", specialtyId],
    queryFn: async () => {
      const res = await GET(
        `/industry/specialties/${specialtyId}/sub-specialties`,
        true
      );
      return res.data as SubSpecialty[];
    },
    enabled: !!specialtyId,
  });
}
