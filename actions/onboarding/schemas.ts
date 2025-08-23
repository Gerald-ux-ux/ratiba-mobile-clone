import { z } from "zod";

export const basicDetailsFormSchema = z.object({
  nationalIdNumber: z.string().min(1, "National ID Number is required"),
  dateOfBirth: z.string().min(1, "Date of Birth is required"),
  location: z.object({
    address: z.string().min(1, "Location is required"),
    latitude: z.number(),
    longitude: z.number(),
    place_id: z.string(),
  }),
});

export type BasicDetailsFormValues = z.infer<typeof basicDetailsFormSchema>;

export const industryFormSchema = z.object({
  industry: z.object({
    name: z.string().min(1, "Select an industry"),
    id: z.string(),
  }),
  professionType: z.object({
    name: z.string().min(1, "Select a profession type"),
    id: z.string(),
  }),
  medicalPersonnel: z.object({
    name: z.string().min(1, "Select a medical personnel"),
    id: z.string(),
  }),
  specialty: z.object({
    name: z.string().min(1, "Select a specialty"),
    id: z.string(),
  }),
  subSpecialty: z.object({
    name: z.string().min(1, "Select a sub-specialty"),
    id: z.string(),
  }),
  registrationNumber: z.string().min(4, "Enter your registration number"),
});

export type IndustryFormValues = z.infer<typeof industryFormSchema>;
