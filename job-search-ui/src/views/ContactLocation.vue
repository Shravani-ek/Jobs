<script setup lang="ts">
import {
  MapPin,
  Mail,
  Phone,
  Globe,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
} from "lucide-vue-next";

import CompanyPreview from "../components/CompanyPreview.vue";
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

/* =========================
   EMITS
========================= */

const emit = defineEmits<{
  (e: "back"): void;
  (e: "continue"): void;
}>();

/* =========================
   DROPDOWN OPTIONS
========================= */

const countryOptions = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Singapore",
  "Germany",
];

const stateOptions = [
  "Maharashtra",
  "Karnataka",
  "Gujarat",
  "Delhi",
  "Telangana",
  "Tamil Nadu",
  "West Bengal",
  "Uttar Pradesh",
  "Kerala",
];

const cityOptions = [
  "Mumbai",
  "Pune",
  "Nagpur",
  "Nashik",
  "Bangalore",
  "Hyderabad",
  "Delhi",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
];

function handleContinue() {
  emit("continue");
}

function handleBack() {
  emit("back");
}
</script>

<template>
  <div class="grid h-full min-h-0 w-full grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_380px]">
    <!-- =====================================
         LEFT FORM
    ====================================== -->
    <section class="flex h-full min-h-0 flex-col rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div class="custom-scroll min-h-0 flex-1 overflow-y-auto p-5 pb-4">
        <!-- HEADER -->
        <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50">
            <MapPin class="h-5 w-5 text-indigo-600" />
          </div>
          <div>
            <h1 class="text-md font-bold text-slate-900">
              Contact &amp; Location Details
            </h1>
            <p class="text-xs text-slate-500">
              Help applicants and partners get in touch with your team.
            </p>
          </div>
        </div>

        <!-- =====================================
             CONTACT FIELDS
        ====================================== -->
        <div class="mt-4 grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2">
          <!-- Official Company Email -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wide text-slate-700">
              Official Company Email
              <span class="text-red-500">*</span>
            </label>
            <div class="relative mt-1.5">
              <Mail class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                v-model="registrationState.email"
                type="email"
                placeholder="contact@company.com"
                class="h-8 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          <!-- Company Phone -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wide text-slate-700">
              Company Phone
              <span class="text-red-500">*</span>
            </label>
            <div class="relative mt-1.5">
              <Phone class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                v-model="registrationState.phone"
                type="tel"
                placeholder="+91 9876543210"
                class="h-8 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          <!-- Official Website URL -->
          <div class="md:col-span-2">
            <label class="block text-xs font-bold uppercase tracking-wide text-slate-700">
              Official Website URL
            </label>
            <div class="relative mt-1.5">
              <Globe class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                v-model="registrationState.website"
                type="url"
                placeholder="https://www.yourcompany.com"
                class="h-8 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>
        </div>

        <!-- =====================================
             HEADQUARTERS LOCATION
        ====================================== -->
        <div class="mt-6 pt-4 border-t border-slate-100">
          <h2 class="text-xs font-bold uppercase tracking-wide text-slate-700">
            Headquarters Location
          </h2>

          <div class="mt-3 grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-3">
            <!-- Country -->
            <div>
              <label class="block text-xs font-medium text-slate-600">
                Country
                <span class="text-red-500">*</span>
              </label>
              <div class="relative mt-1.5">
                <select
                  v-model="registrationState.country"
                  class="h-8 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-8 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="" disabled selected>Select Country</option>
                  <option v-for="country in countryOptions" :key="country" :value="country">
                    {{ country }}
                  </option>
                </select>
                <ChevronDown class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <!-- State -->
            <div>
              <label class="block text-xs font-medium text-slate-600">
                State / Region
                <span class="text-red-500">*</span>
              </label>
              <div class="relative mt-1.5">
                <select
                  v-model="registrationState.state"
                  class="h-8 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-8 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="" disabled selected>Select State</option>
                  <option v-for="state in stateOptions" :key="state" :value="state">
                    {{ state }}
                  </option>
                </select>
                <ChevronDown class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <!-- City -->
            <div>
              <label class="block text-xs font-medium text-slate-600">
                City
                <span class="text-red-500">*</span>
              </label>
              <div class="relative mt-1.5">
                <select
                  v-model="registrationState.city"
                  class="h-8 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-8 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="" disabled selected>Select City</option>
                  <option v-for="city in cityOptions" :key="city" :value="city">
                    {{ city }}
                  </option>
                </select>
                <ChevronDown class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <!-- Street Address -->
            <div class="md:col-span-2">
              <label class="block text-xs font-medium text-slate-600">
                Street Address
                <span class="text-red-500">*</span>
              </label>
              <input
                v-model="registrationState.streetAddress"
                type="text"
                placeholder="e.g. 101, Innovation Tech Park, Phase 1"
                class="mt-1.5 h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <!-- Pincode -->
            <div>
              <label class="block text-xs font-medium text-slate-600">
                Pincode / ZIP Code
                <span class="text-red-500">*</span>
              </label>
              <input
                v-model="registrationState.pincode"
                type="text"
                placeholder="e.g. 411001"
                class="mt-1.5 h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- =====================================
           BUTTONS (FIXED AT BOTTOM)
      ====================================== -->
      <div class="shrink-0 sticky bottom-0 z-20 flex items-center justify-between border-t border-slate-200 bg-white px-4 sm:px-5 py-2 rounded-b-lg shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <button
          type="button"
          @click="handleBack"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft class="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        <button
          type="button"
          @click="handleContinue"
          class="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4338CA] focus:outline-none focus:ring-2 focus:ring-indigo-200 cursor-pointer"
        >
          <span>Save &amp; Continue</span>
          <ArrowRight class="h-3.5 w-3.5" />
        </button>
      </div>
    </section>

    <!-- =====================================
         RIGHT SIDEBAR (LIVE PREVIEW)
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
</template>