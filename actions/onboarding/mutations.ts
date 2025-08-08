import { useMutation, useQuery } from '@tanstack/react-query'
import { GET, POST } from '../apiMethods'
import type {
  Industry,
  Profession,
  ProfessionType,
  Specialty,
  SubSpecialty,
} from './types'

export function useCreateProfileMutation() {
  return useMutation({
    mutationFn: async (data: unknown) => {
      const res = await POST('/profile-setup', data, true)
      return res.data
    },
  })
}

export function useGetIndustries(options?: { enabled?: boolean }) {
  return useQuery<Industry[]>({
    queryKey: ['industries'],
    queryFn: async () => {
      const res = await GET('/industry/industries', true)
      return res.data as Industry[]
    },
    enabled: options?.enabled ?? true,
  })
}

export function useGetProfessionTypes(industryId: string) {
  return useQuery<ProfessionType[]>({
    queryKey: ['profession-types', industryId],
    queryFn: async () => {
      const res = await GET(
        `/industry/industries/${industryId}/profession-types`,
        true,
      )
      return res.data as ProfessionType[]
    },
    enabled: !!industryId,
  })
}

export function useGetProfessions(professionTypeId: string, enabled: boolean) {
  return useQuery<Profession[]>({
    queryKey: ['professions', professionTypeId],
    queryFn: async () => {
      const res = await GET(
        `/industry/profession-types/${professionTypeId}/professions`,
        true,
      )
      return res.data as Profession[]
    },
    enabled: enabled ?? true,
  })
}

export function useGetSpecialties(professionId: string, enabled: boolean) {
  return useQuery<Specialty[]>({
    queryKey: ['specialties', professionId],
    queryFn: async () => {
      const res = await GET(
        `/industry/professions/${professionId}/specialties`,
        true,
      )

      return res.data as Specialty[]
    },
    enabled: enabled ?? true,
  })
}

export function useGetSubSpecialties(specialtyId: string) {
  return useQuery<SubSpecialty[]>({
    queryKey: ['sub-specialties', specialtyId],
    queryFn: async () => {
      const res = await GET(
        `/industry/specialties/${specialtyId}/sub-specialties`,
        true,
      )
      return res.data as SubSpecialty[]
    },
    enabled: !!specialtyId,
  })
}
