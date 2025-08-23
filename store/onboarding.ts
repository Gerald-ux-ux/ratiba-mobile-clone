import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist } from "zustand/middleware";

// Basic Details Interface
export interface BasicDetails {
  nationalIdNumber: string;
  dateOfBirth: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
    place_id: string;
  };
}

// Industry Selection Interface
export interface IndustrySelection {
  industry: {
    name: string;
    id: string;
  };
  professionType: {
    name: string;
    id: string;
  };
  medicalPersonnel: {
    name: string;
    id: string;
  };
  specialty: {
    name: string;
    id: string;
  };
  subSpecialty: {
    name: string;
    id: string;
  };
  registrationNumber: string;
}

// Form Data Interface
export interface FormData {
  basicDetails: BasicDetails;
  industrySelection: IndustrySelection;
}

// Onboarding Store State
export interface OnboardingStoreState {
  currentStep: number;
  isCompleted: boolean;
  isLoading: boolean;
  formData: FormData;
}

const initialState: OnboardingStoreState = {
  currentStep: 0,
  isCompleted: false,
  isLoading: false,
  formData: {
    basicDetails: {
      nationalIdNumber: "",
      dateOfBirth: "",
      location: {
        address: "",
        latitude: 0,
        longitude: 0,
        place_id: "",
      },
    },
    industrySelection: {
      industry: { name: "", id: "" },
      professionType: { name: "", id: "" },
      medicalPersonnel: { name: "", id: "" },
      specialty: { name: "", id: "" },
      subSpecialty: { name: "", id: "" },
      registrationNumber: "",
    },
  },
};

export interface OnboardingStore extends OnboardingStoreState {
  setCurrentStep: (step: number) => void;
  setIsCompleted: (isCompleted: boolean) => void;
  setIsLoading: (isLoading: boolean) => void;
  updateBasicDetails: (data: Partial<BasicDetails>) => void;
  updateIndustrySelection: (data: Partial<IndustrySelection>) => void;
  updateIndustrySelectionField: <K extends keyof IndustrySelection>(
    field: K,
    value: IndustrySelection[K]
  ) => void;
  resetOnboarding: () => void;
  nextStep: () => void;
  prevStep: () => void;
  canProceed: () => boolean;
}

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      setCurrentStep: (currentStep) => set({ currentStep }),
      setIsCompleted: (isCompleted) => set({ isCompleted }),
      setIsLoading: (isLoading) => set({ isLoading }),
      updateBasicDetails: (data) =>
        set((state) => ({
          formData: {
            ...state.formData,
            basicDetails: { ...state.formData.basicDetails, ...data },
          },
        })),
      updateIndustrySelection: (data) =>
        set((state) => ({
          formData: {
            ...state.formData,
            industrySelection: { ...state.formData.industrySelection, ...data },
          },
        })),
      updateIndustrySelectionField: (field, value) =>
        set((state) => ({
          formData: {
            ...state.formData,
            industrySelection: {
              ...state.formData.industrySelection,
              [field]: value,
            },
          },
        })),
      resetOnboarding: () => {
        set(initialState);
        // Clear the persisted storage
        AsyncStorage.removeItem("onboarding-store");
      },
      nextStep: () => {
        const { currentStep } = get();
        if (currentStep < 2) set({ currentStep: currentStep + 1 });
      },
      prevStep: () => {
        const { currentStep } = get();
        if (currentStep > 0) set({ currentStep: currentStep - 1 });
      },
      canProceed: () => {
        const { currentStep, formData } = get();

        switch (currentStep) {
          case 0: // Basic Details
            const hasNationalId = !!formData.basicDetails.nationalIdNumber;
            const hasDateOfBirth = !!formData.basicDetails.dateOfBirth;
            const hasLocation = !!formData.basicDetails.location.address;
            return hasNationalId && hasDateOfBirth && hasLocation;
          case 1: // Industry Selection
            return !!formData.industrySelection.industry.name;
          case 2: // Completion
            return true;
          default:
            return true;
        }
      },
    }),
    {
      name: "onboarding-store",
      storage: {
        getItem: async (name) => {
          const value = await AsyncStorage.getItem(name);
          return value ? JSON.parse(value) : null;
        },
        setItem: async (name, value) => {
          await AsyncStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: async (name) => {
          await AsyncStorage.removeItem(name);
        },
      },
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isLoading = false;
        }
      },
    }
  )
);
