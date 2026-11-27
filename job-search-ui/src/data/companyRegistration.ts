import { reactive, computed, watch } from "vue";

export interface CompanyRegistrationData {
  // Step 1: Core Profile
  legalName: string;
  brandName: string;
  industry: string;
  organizationType: string;
  companySize: string;
  foundedYear: string | number;

  // Step 2: Contact & Location
  email: string;
  phone: string;
  website: string;
  country: string;
  state: string;
  city: string;
  streetAddress: string;
  pincode: string;

  // Step 3: Legal & Tax
  cin: string;
  llpin: string;
  pan: string;
  gstin: string;
  udyam: string;
  documentType: string;
  documentNumber: string;
  uploadedFileName: string;

  // Step 4: Branding & Bio
  tagline: string;
  aboutCompany: string;
  logoUrl: string;
  coverUrl: string;
}

const STORAGE_KEY = "nxtturn_company_registration_v1";

const defaultState: CompanyRegistrationData = {
  // Step 1: Core Profile
  legalName: "",
  brandName: "",
  industry: "",
  organizationType: "",
  companySize: "",
  foundedYear: "",

  // Step 2: Contact & Location
  email: "",
  phone: "",
  website: "",
  country: "",
  state: "",
  city: "",
  streetAddress: "",
  pincode: "",

  // Step 3: Legal & Tax
  cin: "",
  llpin: "",
  pan: "",
  gstin: "",
  udyam: "",
  documentType: "",
  documentNumber: "",
  uploadedFileName: "",

  // Step 4: Branding & Bio
  tagline: "",
  aboutCompany: "",
  logoUrl: "",
  coverUrl: "",
};

function loadSavedState(): Partial<CompanyRegistrationData> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error("Failed to parse company registration data from localStorage", e);
  }
  return {};
}

function persistState(state: CompanyRegistrationData) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to persist company registration to localStorage", e);
  }
}

export const registrationState = reactive<CompanyRegistrationData>({
  ...defaultState,
  ...loadSavedState(),
});

// Automatically persist any changes
watch(
  registrationState,
  (newVal) => {
    persistState(newVal);
  },
  { deep: true }
);

export function updateRegistrationState(data: Partial<CompanyRegistrationData>) {
  Object.assign(registrationState, data);
  persistState(registrationState);
}

export function resetRegistrationState() {
  Object.assign(registrationState, defaultState);
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function hasRegistrationData(): boolean {
  return Boolean(
    registrationState.brandName ||
    registrationState.legalName ||
    registrationState.tagline ||
    registrationState.website ||
    registrationState.city ||
    registrationState.logoUrl ||
    registrationState.coverUrl
  );
}

export function getCompanyInitials(name?: string): string {
  if (!name || !name.trim()) return "WA";
  const clean = name.trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return clean.substring(0, 2).toUpperCase();
}

export function formatWebsiteDisplay(url?: string): string {
  if (!url || !url.trim()) return "";
  return url.trim().replace(/^https?:\/\//i, "").replace(/\/$/, "");
}

export const previewCompanyName = computed(() => {
  const brand = registrationState.brandName ? String(registrationState.brandName).trim() : "";
  const legal = registrationState.legalName ? String(registrationState.legalName).trim() : "";
  return brand || legal || "";
});

export const previewLegalInfo = computed(() => {
  const legal = registrationState.legalName ? String(registrationState.legalName).trim() : "";
  const cin = registrationState.cin ? String(registrationState.cin).trim() : "";
  const llpin = registrationState.llpin ? String(registrationState.llpin).trim() : "";
  return legal || cin || llpin || "";
});

export const previewLocation = computed(() => {
  const parts = [
    registrationState.city ? String(registrationState.city).trim() : "",
    registrationState.state ? String(registrationState.state).trim() : "",
    registrationState.country ? String(registrationState.country).trim() : "",
  ].filter(Boolean);
  return parts.join(", ");
});

export const previewTagline = computed(() => {
  return registrationState.tagline ? String(registrationState.tagline).trim() : "";
});

export const previewWebsite = computed(() => {
  return registrationState.website ? String(registrationState.website).trim() : "";
});

export const previewTaxStatus = computed(() => {
  if (
    registrationState.uploadedFileName ||
    registrationState.cin ||
    registrationState.gstin ||
    registrationState.pan
  ) {
    return "Document Attached";
  }
  return "Pending Docs";
});

export const previewVerified = computed(() => {
  return Boolean(
    registrationState.uploadedFileName ||
    registrationState.cin ||
    registrationState.gstin ||
    registrationState.pan
  );
});
