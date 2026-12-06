import type {
  Industry,
  Profession,
  ProfessionType,
  Specialty,
  SubSpecialty,
} from "@/actions/onboarding/types";
import type { LoginRequest, LoginUserData, RegisterRequest } from "@/actions/auth/types";

export type MockApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface MockApiResponse {
  data: unknown;
  status: number;
}

interface MockUser extends LoginUserData {
  user_id: string;
}

const now = new Date().toISOString();

const industries: Industry[] = [
  {
    id: "industry-healthcare",
    name: "Healthcare",
    description: "Healthcare and medical services",
    created_at: now,
    updated_at: now,
  },
];

const professionTypes: ProfessionType[] = [
  {
    id: "profession-type-clinical",
    name: "Clinical",
    industry_id: "industry-healthcare",
    created_at: now,
    updated_at: now,
  },
  {
    id: "profession-type-allied",
    name: "Allied Health",
    industry_id: "industry-healthcare",
    created_at: now,
    updated_at: now,
  },
];

const professions: Profession[] = [
  {
    id: "profession-nurse",
    name: "Nurse",
    profession_type_id: "profession-type-clinical",
    created_at: now,
    updated_at: now,
  },
  {
    id: "profession-physician",
    name: "Physician",
    profession_type_id: "profession-type-clinical",
    created_at: now,
    updated_at: now,
  },
  {
    id: "profession-clinical-officer",
    name: "Clinical Officer",
    profession_type_id: "profession-type-allied",
    created_at: now,
    updated_at: now,
  },
];

const specialties: Specialty[] = [
  {
    id: "specialty-nursing",
    name: "General Nursing",
    profession_id: "profession-nurse",
    created_at: now,
    updated_at: now,
  },
  {
    id: "specialty-critical-care",
    name: "Critical Care",
    profession_id: "profession-nurse",
    created_at: now,
    updated_at: now,
  },
  {
    id: "specialty-family-medicine",
    name: "Family Medicine",
    profession_id: "profession-physician",
    created_at: now,
    updated_at: now,
  },
  {
    id: "specialty-pediatrics",
    name: "Pediatrics",
    profession_id: "profession-physician",
    created_at: now,
    updated_at: now,
  },
  {
    id: "specialty-emergency-care",
    name: "Emergency Care",
    profession_id: "profession-clinical-officer",
    created_at: now,
    updated_at: now,
  },
];

const subSpecialties: SubSpecialty[] = [
  {
    id: "sub-specialty-adult",
    name: "Adult Care",
    specialty_id: "specialty-nursing",
    created_at: now,
    updated_at: now,
  },
  {
    id: "sub-specialty-neonatal",
    name: "Neonatal Care",
    specialty_id: "specialty-critical-care",
    created_at: now,
    updated_at: now,
  },
  {
    id: "sub-specialty-primary-care",
    name: "Primary Care",
    specialty_id: "specialty-family-medicine",
    created_at: now,
    updated_at: now,
  },
  {
    id: "sub-specialty-general-pediatrics",
    name: "General Pediatrics",
    specialty_id: "specialty-pediatrics",
    created_at: now,
    updated_at: now,
  },
  {
    id: "sub-specialty-urgent-care",
    name: "Urgent Care",
    specialty_id: "specialty-emergency-care",
    created_at: now,
    updated_at: now,
  },
];

const users = new Map<string, MockUser>();
const userIds = new Map<string, string>();
const basicDetailsByUser = new Map<string, Record<string, unknown>>();
const userIndustries = new Map<string, Industry[]>();
let currentUser: MockUser | null = null;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringValue(record: Record<string, unknown>, key: string): string {
  const value = record[key];
  return typeof value === "string" ? value : "";
}

function getUserId(email: string): string {
  const normalizedEmail = email.toLowerCase();
  let userId = userIds.get(normalizedEmail);
  if (!userId) {
    userId = `demo-user-${userIds.size + 1}`;
    userIds.set(normalizedEmail, userId);
  }
  return userId;
}

function makeError(status: number, message: string): Error {
  const error = new Error(message) as Error & {
    response: { status: number; data: { message: string } };
  };
  error.response = { status, data: { message } };
  return error;
}

function getPath(url: string): string {
  return url
    .replace(/^https?:\/\/[^/]+/i, "")
    .split("?")[0]
    .replace(/\/+$/, "") || "/";
}

function createMockUser(
  email: string,
  registration?: Partial<RegisterRequest>
): MockUser {
  const existingUser = users.get(email.toLowerCase());
  const firstName =
    registration?.first_name ||
    existingUser?.first_name ||
    email.split("@")[0] ||
    "Demo";
  const lastName = registration?.last_name || existingUser?.last_name || "User";
  const userId = getUserId(email);

  return {
    access_token: `mock-token-${userId}`,
    token_type: "bearer",
    first_name: firstName,
    last_name: lastName,
    email,
    phone_number: registration?.phone_number || existingUser?.phone_number || "",
    role: registration?.role || existingUser?.role || "healthcare-professional",
    user_id: userId,
  };
}

function respond(data: unknown, status = 200): MockApiResponse {
  return { data, status };
}

export async function mockApiRequest(
  method: MockApiMethod,
  url: string,
  data?: unknown
): Promise<MockApiResponse> {
  await new Promise<void>((resolve) => setTimeout(resolve, 250));

  const path = getPath(url);
  const body = isRecord(data) ? data : {};

  if (method === "POST" && path === "/auth/login") {
    const loginData = data as LoginRequest | undefined;
    if (!loginData?.email || !loginData.password) {
      throw makeError(401, "Enter an email and password to sign in.");
    }

    currentUser = createMockUser(loginData.email);
    return respond({ data: currentUser });
  }

  if (method === "GET" && path === "/auth/me/user-id") {
    if (!currentUser) {
      throw makeError(401, "Log in to retrieve the demo user.");
    }
    return respond({ user_id: currentUser.user_id });
  }

  if (method === "POST" && path === "/users") {
    const registration = data as RegisterRequest | undefined;
    if (!registration?.email) {
      throw makeError(400, "An email is required to register.");
    }
    users.set(
      registration.email.toLowerCase(),
      createMockUser(registration.email, registration)
    );
    return respond({ message: "Demo account registered." });
  }

  if (method === "POST" && path === "/users/basic-details") {
    const userId = currentUser?.user_id;
    if (!userId) {
      throw makeError(401, "Log in before saving profile details.");
    }
    basicDetailsByUser.set(userId, body);
    return respond({ message: "Demo profile details saved." });
  }

  if (method === "POST" && path === "/industry/user-industries") {
    const userId = currentUser?.user_id;
    if (!userId) {
      throw makeError(401, "Log in before saving your profession.");
    }
    const industry = industries.find(
      (item) => item.id === stringValue(body, "industry_id")
    );
    if (!industry) {
      throw makeError(400, "Select a valid demo industry.");
    }
    const existing = userIndustries.get(userId) || [];
    userIndustries.set(userId, [...existing, industry]);
    return respond({ message: "Demo profession saved." });
  }

  if (method === "GET" && path === "/industry/industries") {
    return respond(industries);
  }

  const professionTypesMatch = path.match(
    /^\/industry\/industries\/([^/]+)\/profession-types$/
  );
  if (method === "GET" && professionTypesMatch) {
    return respond(
      professionTypes.filter(
        (item) => item.industry_id === professionTypesMatch[1]
      )
    );
  }

  const professionsMatch = path.match(
    /^\/industry\/profession-types\/([^/]+)\/professions$/
  );
  if (method === "GET" && professionsMatch) {
    return respond(
      professions.filter(
        (item) => item.profession_type_id === professionsMatch[1]
      )
    );
  }

  const specialtiesMatch = path.match(
    /^\/industry\/professions\/([^/]+)\/specialties$/
  );
  if (method === "GET" && specialtiesMatch) {
    return respond(
      specialties.filter((item) => item.profession_id === specialtiesMatch[1])
    );
  }

  const subSpecialtiesMatch = path.match(
    /^\/industry\/specialties\/([^/]+)\/sub-specialties$/
  );
  if (method === "GET" && subSpecialtiesMatch) {
    return respond(
      subSpecialties.filter(
        (item) => item.specialty_id === subSpecialtiesMatch[1]
      )
    );
  }

  const userIndustriesMatch = path.match(
    /^\/industry\/user-industries\/([^/]+)$/
  );
  if (method === "GET" && userIndustriesMatch) {
    return respond(userIndustries.get(userIndustriesMatch[1]) || []);
  }

  if (method === "POST" && path === "/users/verify-otp") {
    if (stringValue(body, "otp_code") !== "123456") {
      throw makeError(400, "Use demo verification code 123456.");
    }
    return respond({ message: "Demo account verified." });
  }

  if (method === "POST" && path === "/users/resend-otp") {
    return respond({ message: "Demo verification code is 123456." });
  }

  if (method === "POST" && path === "/password-reset/forgot-password") {
    return respond({ message: "Demo password reset request accepted." });
  }

  if (method === "POST" && path === "/password-reset/reset-password") {
    return respond({ message: "Demo password reset completed." });
  }

  if (method === "POST" && path === "/auth/logout") {
    currentUser = null;
    return respond({ message: "Demo user logged out." });
  }

  throw makeError(501, `No mock response is defined for ${method} ${path}.`);
}
