import type {
  Industry,
  Profession,
  ProfessionType,
  Specialty,
  SubSpecialty,
} from '@/actions/onboarding/types'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Industry Store for caching data
export interface IndustryStore {
  // Data
  industries: Industry[]
  professionTypes: ProfessionType[]
  professions: Profession[]
  specialties: Specialty[]
  subSpecialties: SubSpecialty[]

  // Actions
  setIndustries: (industries: Industry[]) => void
  setProfessionTypes: (professionTypes: ProfessionType[]) => void
  setProfessions: (professions: Profession[]) => void
  setSpecialties: (specialties: Specialty[]) => void
  setSubSpecialties: (subSpecialties: SubSpecialty[]) => void

  // Clear actions
  clearProfessionTypes: () => void
  clearProfessions: () => void
  clearSpecialties: () => void
  clearSubSpecialties: () => void
}

export const useIndustryStore = create<IndustryStore>()(
  persist(
    (set) => ({
      // Data
      industries: [],
      professionTypes: [],
      professions: [],
      specialties: [],
      subSpecialties: [],

      // Actions
      setIndustries: (industries) => set({ industries }),
      setProfessionTypes: (professionTypes) => set({ professionTypes }),
      setProfessions: (professions) => set({ professions }),
      setSpecialties: (specialties) => set({ specialties }),
      setSubSpecialties: (subSpecialties) => set({ subSpecialties }),

      // Clear actions
      clearProfessionTypes: () => set({ professionTypes: [] }),
      clearProfessions: () => set({ professions: [] }),
      clearSpecialties: () => set({ specialties: [] }),
      clearSubSpecialties: () => set({ subSpecialties: [] }),
    }),
    {
      name: 'industry-store',
      partialize: (state) => ({
        industries: state.industries,
        professionTypes: state.professionTypes,
        professions: state.professions,
        specialties: state.specialties,
        subSpecialties: state.subSpecialties,
      }),
    },
  ),
)
