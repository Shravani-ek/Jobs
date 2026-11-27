<script setup lang="ts">
import { ref, onErrorCaptured } from "vue";
import { useRouter } from "vue-router";

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
} from "lucide-vue-next";

import Navbar from "../components/Navbar.vue";
import CompanyPreview from "../components/CompanyPreview.vue";
import ContactLocation from "./ContactLocation.vue";
import LegalTax from "./LegalTax.vue";
import BrandingBio from "./BrandingBio.vue";
import ReviewSubmit from "./ReviewSubmit.vue";
import {
  registrationState,
  previewCompanyName,
  previewLegalInfo,
  previewLocation,
  previewTagline,
  previewWebsite,
  previewTaxStatus,
  previewVerified,
} from "../data/companyRegistration";

const router = useRouter();

/* -----------------------------
   FORM DATA
----------------------------- */

const companyForm = registrationState;

/* -----------------------------
   DROPDOWN OPTIONS
----------------------------- */

const industryOptions = [
  "Software & IT Services",
  "FinTech",
  "Healthcare",
  "Education",
  "E-commerce",
  "Manufacturing",
  "Consulting",
];

const organizationOptions = [
  "Private Limited",
  "Public Limited",
  "LLP",
  "Partnership",
  "Sole Proprietorship",
];

const companySizeOptions = [
  "1–10 employees",
  "11–50 employees",
  "51–200 employees",
  "201–500 employees",
  "500+ employees",
];

/* -----------------------------
   REGISTRATION STEPS
----------------------------- */

const steps = [
  {
    number: 1,
    title: "Company Profile",
  },
  {
    number: 2,
    title: "Contact & Location",
  },
  {
    number: 3,
    title: "Legal & Tax",
  },
  {
    number: 4,
    title: "Branding & Bio",
  },
  {
    number: 5,
    title: "Review & Submit",
  },
];

const currentStep = ref(1);

/* -----------------------------
   NAVIGATION
----------------------------- */

function goBack() {
  if (currentStep.value > 1) {
    currentStep.value--;
  } else {
    router.push("/");
  }
}

function continueStep() {
  if (currentStep.value < steps.length) {
    currentStep.value++;
  }
}

function saveAndExit() {
  console.log("Company registration saved", companyForm);

  router.push("/company-dashboard");
}

onErrorCaptured((err, _instance, info) => {
  console.error("Caught error in RegisterCompany:", err, info);
  return false;
});
</script>

<template>
  <div class="fixed inset-0 flex flex-col overflow-hidden bg-slate-50 text-slate-900">

    <!-- =====================================
         EXISTING NAVBAR
    ====================================== -->

    <Navbar :show-secondary="false" />

    <!-- =====================================
         PAGE CONTENT
    ====================================== -->

    <main class="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col overflow-hidden px-6 pb-2 pt-0">

      <!-- =====================================
           STEPS
      ====================================== -->

      <section
        class="mt-3 shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2.5 shadow-sm"
      >
        <div class="flex items-center gap-4 lg:gap-6">
          <button
            @click="goBack"
            class="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-slate-700 transition hover:text-[#4F46E5]"
          >
            <ArrowLeft class="h-4 w-4" />
            <span>Back</span>
          </button>

          <div class="h-6 w-px shrink-0 bg-slate-200" />

          <div class="flex flex-1 items-center justify-between gap-3 overflow-x-auto">
            <template
              v-for="(step, index) in steps"
              :key="step.number"
            >
              <button
                type="button"
                @click="currentStep = step.number"
                class="flex items-center gap-3 cursor-pointer group text-left transition"
              >
                <!-- Number -->
                <div
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition"
                  :class="
                    currentStep === step.number
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white shadow-xs'
                      : currentStep > step.number
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-600'
                        : 'border-slate-300 bg-white text-slate-700 group-hover:border-[#4F46E5]'
                  "
                >
                  <span class="text-sm font-semibold">
                    {{ step.number }}
                  </span>
                </div>

                <!-- Text -->
                <div class="hidden lg:block">
                  <p
                    class="text-xs font-semibold transition"
                    :class="
                      currentStep === step.number
                        ? 'text-[#4F46E5]'
                        : 'text-slate-700 group-hover:text-[#4F46E5]'
                    "
                  >
                    {{ step.title }}
                  </p>
                </div>
              </button>

              <!-- Arrow -->
              <ArrowRight
                v-if="index < steps.length - 1"
                class="h-5 w-5 shrink-0 text-slate-400"
              />
            </template>
          </div>
        </div>
      </section>

      <div class="mt-3 min-h-0 flex-1 overflow-hidden flex flex-col w-full">

      <div v-if="currentStep === 1" class="grid h-full min-h-0 w-full grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_380px]">

        <!-- =====================================
             LEFT FORM
        ====================================== -->

        <section
          class="flex h-full min-h-0 flex-col rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden"
        >
          <div class="custom-scroll min-h-0 flex-1 overflow-y-auto p-5 pb-4">
            <!-- Section heading -->
            <div class="flex items-center gap-3">
              <div
                class="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50"
              >
                <Building2 class="h-5 w-5 text-[#4F46E5]" />
              </div>

              <div>
                <h2 class="text-md font-bold text-slate-900">
                  Company Core Profile
                </h2>

                <p class="text-xs text-slate-500">
                  Enter the core details about your organization.
                </p>
              </div>
            </div>

            <!-- =====================================
                 FORM FIELDS
            ====================================== -->
            <div class="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
              <!-- Legal Company Name -->
              <div>
                <label class="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Legal Company Name
                  <span class="text-red-500">*</span>
                </label>

                <input
                  v-model="companyForm.legalName"
                  type="text"
                  placeholder="e.g. Amazon Private Limited"
                  class="mt-2 h-8 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <!-- Display Brand Name -->
              <div>
                <label class="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Display Brand Name
                  <span class="text-red-500">*</span>
                </label>

                <input
                  v-model="companyForm.brandName"
                  type="text"
                  placeholder="e.g. Acme Corp"
                  class="mt-2 h-8 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <!-- Industry -->
              <div>
                <label class="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Industry Sector
                  <span class="text-red-500">*</span>
                </label>

                <div class="relative">
                  <select
                    v-model="companyForm.industry"
                    class="mt-2 h-8 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-10 text-sm text-slate-700 outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                  >
                    <option value="" disabled selected>Select industry</option>
                    <option
                      v-for="industry in industryOptions"
                      :key="industry"
                      :value="industry"
                    >
                      {{ industry }}
                    </option>
                  </select>

                  <ChevronDown
                    class="pointer-events-none absolute right-3 top-2 h-5 w-5 text-slate-500"
                  />
                </div>
              </div>

              <!-- Organization -->
              <div>
                <label class="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Organization Type
                  <span class="text-red-500">*</span>
                </label>

                <div class="relative">
                  <select
                    v-model="companyForm.organizationType"
                    class="mt-2 h-8 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-10 text-sm text-slate-700 outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                  >
                    <option value="" disabled selected>Select organization type</option>
                    <option
                      v-for="type in organizationOptions"
                      :key="type"
                      :value="type"
                    >
                      {{ type }}
                    </option>
                  </select>

                  <ChevronDown
                    class="pointer-events-none absolute right-3 top-2 h-5 w-5 text-slate-500"
                  />
                </div>
              </div>

              <!-- Company Size -->
              <div>
                <label class="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Company Size
                  <span class="text-red-500">*</span>
                </label>

                <div class="relative">
                  <select
                    v-model="companyForm.companySize"
                    class="mt-2 h-8 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-10 text-sm text-slate-700 outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                  >
                    <option value="" disabled selected>Select company size</option>
                    <option
                      v-for="size in companySizeOptions"
                      :key="size"
                      :value="size"
                    >
                      {{ size }}
                    </option>
                  </select>

                  <ChevronDown
                    class="pointer-events-none absolute right-3 top-3 h-5 w-5 text-slate-500"
                  />
                </div>
              </div>

              <!-- Founded Year -->
              <div>
                <label class="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Founded Year
                  <span class="text-red-500">*</span>
                </label>

                <div class="relative">
                  <input
                    v-model="companyForm.foundedYear"
                    type="number"
                    placeholder="e.g. 2024"
                    class="mt-2 h-8 w-full rounded-lg border border-slate-200 bg-white px-3 pr-10 text-sm text-slate-700 outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400"
                  />

                  <CalendarDays
                    class="pointer-events-none absolute right-3 top-2 h-4 w-4 text-slate-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- =====================================
               ACTION BUTTONS (FIXED AT BOTTOM)
          ====================================== -->
          <div class="shrink-0 sticky bottom-0 z-20 flex items-center justify-between border-t border-slate-200 bg-white px-4 sm:px-5 py-2 rounded-b-lg shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
            <button
              type="button"
              @click="goBack"
              class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft class="h-3.5 w-3.5" />
              <span>Back</span>
            </button>

            <button
              type="button"
              @click="continueStep"
              class="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4338CA] focus:outline-none focus:ring-2 focus:ring-indigo-200 cursor-pointer"
            >
              <span>Save &amp; Continue</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        <!-- =====================================
             RIGHT LIVE PREVIEW
        ====================================== -->
        <aside class="custom-scroll h-full min-h-0 min-w-0 overflow-y-auto pr-1">
          <CompanyPreview
            :company-name="previewCompanyName"
            :industry="registrationState.industry"
            :legal-info="previewLegalInfo"
            :location="previewLocation"
            :company-size="registrationState.companySize"
            :organization-type="registrationState.organizationType"
            :founded-year="registrationState.foundedYear"
            :tagline="previewTagline"
            :website="previewWebsite"
            :logo-url="registrationState.logoUrl"
            :cover-url="registrationState.coverUrl"
            :tax-status="previewTaxStatus"
            :verified="previewVerified"
            profile-label="View Company Profile"
          />
        </aside>
      </div>

      <ContactLocation
        v-else-if="currentStep === 2"
        @back="currentStep--"
        @continue="continueStep"
      />

      <LegalTax
        v-else-if="currentStep === 3"
        @back="currentStep--"
        @continue="continueStep"
      />

      <BrandingBio
        v-else-if="currentStep === 4"
        @back="currentStep--"
        @continue="continueStep"
      />

      <ReviewSubmit
        v-else-if="currentStep === 5"
        @back="currentStep--"
        @submit="saveAndExit"
      />

      </div>

    </main>

  </div>
</template>