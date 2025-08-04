// Industry - GET /api/v1/industry/industries
export interface Industry {
  name: string
  description: string
  id: string
  created_at: string
  updated_at: string
}

export interface IndustriesResponse {
  data: Industry[]
}

// Profession Type - GET /api/v1/industry/industries/{industry_id}/profession-types
export interface ProfessionType {
  name: string
  industry_id: string
  id: string
  created_at: string
  updated_at: string
}

export interface ProfessionTypesResponse {
  data: ProfessionType[]
}

// Profession - GET /api/v1/industry/profession-types/{profession_type_id}/professions
export interface Profession {
  name: string
  profession_type_id: string
  id: string
  created_at: string
  updated_at: string
}

export interface ProfessionsResponse {
  data: Profession[]
}

// Specialty - GET /api/v1/industry/professions/{profession_id}/specialties
export interface Specialty {
  name: string
  profession_id: string
  id: string
  created_at: string
  updated_at: string
}

export interface SpecialtiesResponse {
  data: Specialty[]
}

// Sub Specialty - GET /api/v1/industry/specialties/{specialty_id}/sub-specialties
export interface SubSpecialty {
  name: string
  specialty_id: string
  id: string
  created_at: string
  updated_at: string
}

export interface SubSpecialtiesResponse {
  data: SubSpecialty[]
}
