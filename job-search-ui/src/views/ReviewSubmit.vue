<script setup lang="ts">
import { computed } from "vue";
import {
  BadgeCheck,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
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

const emit = defineEmits<{
  (e: "back"): void;
  (e: "submit"): void;
}>();

/* ---------------------------------
   Company Information
---------------------------------- */

const companyDetails = computed(() => [
  {
    label: "LEGAL NAME",
    value: registrationState.legalName || "Not provided",
  },
  {
    label: "DISPLAY NAME",
    value: registrationState.brandName || registrationState.legalName || "Not provided",
  },
  {
    label: "INDUSTRY",
    value: registrationState.industry || "Not provided",
  },
  {
    label: "ORGANIZATION TYPE",
    value: registrationState.organizationType || "Not provided",
  },
  {
    label: "FOUNDED YEAR",
    value: registrationState.foundedYear ? String(registrationState.foundedYear) : "Not provided",
  },
  {
    label: "OFFICIAL EMAIL",
    value: registrationState.email || "Not provided",
  },
  {
    label: "CONTACT PHONE",
    value: registrationState.phone || "Not provided",
  },
  {
    label: "HEADQUARTERS",
    value: previewLocation.value || "Not provided",
  },
  {
    label: "PINCODE",
    value: registrationState.pincode || "Not provided",
  },
]);

/* ---------------------------------
   Legal / Tax Information
---------------------------------- */

const taxDetails = computed(() => [
  {
    label: "CIN",
    value: registrationState.cin || "N/A",
  },
  {
    label: "PAN",
    value: registrationState.pan || "N/A",
  },
  {
    label: "GSTIN",
    value: registrationState.gstin || "N/A",
  },
  {
    label: "UDYAM NO.",
    value: registrationState.udyam || "N/A",
  },
]);

/* ---------------------------------
   Primary Contact
---------------------------------- */

const primaryContact = {
  role: "Owner",
  id: "21",
};



/* ---------------------------------
   Submit
---------------------------------- */

function handleSubmit() {
  emit("submit");
}
</script>

<template>
  <div class="flex flex-col h-full min-h-0 w-full flex-1 overflow-hidden">
    <div class="grid h-full min-h-0 w-full grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_380px]">

      <!-- =========================================
           LEFT : REVIEW REGISTRATION
      ========================================== -->
      <div
        class="flex h-full min-h-0 flex-col rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden"
      >
        <div class="review-submit-scroll min-h-0 flex-1 overflow-y-auto p-5 pb-4">

        <!-- Header -->
        <div
          class="flex items-start gap-3 border-b border-slate-200 pb-4"
        >
          <div
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50"
          >
            <BadgeCheck class="h-5 w-5 text-indigo-600" />
          </div>

          <div>
            <h2 class="text-md font-bold text-slate-900">
              Review Registration Schema
            </h2>

            <p class="mt-1 text-xs text-slate-500">
              Confirm all company schema fields before submission.
            </p>
          </div>
        </div>

        <!-- =====================================
             COMPANY INFORMATION CARD
        ====================================== -->
        <div
          class="mt-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3"
        >

          <!-- Company Details -->
          <div class="grid grid-cols-1 gap-x-12 gap-y-5 sm:grid-cols-2">

            <div
              v-for="item in companyDetails"
              :key="item.label"
            >
              <p
                class="text-[10px] font-semibold tracking-wide text-slate-400"
              >
                {{ item.label }}
              </p>

              <p
                class="mt-1 text-[12px] font-medium text-slate-900"
              >
                {{ item.value }}
              </p>
            </div>

          </div>

          <!-- Tax Details -->
          <div
            class="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4"
          >
            <div
              v-for="item in taxDetails"
              :key="item.label"
            >
              <p
                class="text-[10px] font-semibold tracking-wide text-slate-400"
              >
                {{ item.label }}
              </p>

              <p
                class="mt-1 break-all text-[12px] font-medium text-slate-900"
              >
                {{ item.value }}
              </p>
            </div>
          </div>

          <!-- Divider -->
          <div class="my-3 border-t border-slate-200"></div>

          <!-- Primary Contact -->
          <div class="flex items-center justify-between gap-3">

            <div class="flex items-center gap-2">
              <CheckCircle2
                class="h-4 w-4 text-emerald-500"
              />

              <span class="text-[12px] text-slate-600">
                Primary Contact Role:
                <span class="font-medium text-slate-700">
                  {{ primaryContact.role }}
                </span>
                (ID: {{ primaryContact.id }})
              </span>
            </div>

            <span
              class="rounded-md bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-600"
            >
              PRIMARY CONTACT
            </span>

          </div>
        </div>

        <!-- =====================================
             EMPLOYER AGREEMENT
        ====================================== -->
        <div
          class="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4"
        >
          <div class="flex items-start gap-3">

            <ShieldCheck
              class="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
            />

            <div>
              <p
                class="text-[12px] font-bold text-amber-700"
              >
                Employer Agreement
              </p>

              <p
                class="mt-1 text-[12px] leading-5 text-amber-700"
              >
                By submitting, you verify that you are an authorized
                representative of this company and agree to NxtTurn Employer
                Terms.
              </p>
            </div>

          </div>
        </div>

        </div>
        <!-- =====================================
             BOTTOM BUTTONS (FIXED AT BOTTOM)
        ====================================== -->
        <div class="shrink-0 sticky bottom-0 z-20 flex items-center justify-between border-t border-slate-200 bg-white px-4 sm:px-5 py-2 rounded-b-lg shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
          <!-- Back -->
          <button
            type="button"
            @click="emit('back')"
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft class="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <!-- Submit -->
          <button
            type="button"
            @click="handleSubmit"
            class="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 cursor-pointer"
          >
            <Sparkles class="h-3.5 w-3.5" />
            <span>Submit Company Registration</span>
          </button>
        </div>
      </div>


      <!-- =========================================
           RIGHT : LIVE CARD PREVIEW
      ========================================== -->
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
  </div>
</template>

<style scoped>
.review-submit-scroll {
  scrollbar-color: #cbd5e1 transparent;
  scrollbar-width: thin;
}

.review-submit-scroll::-webkit-scrollbar {
  width: 6px;
}

.review-submit-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.review-submit-scroll::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 999px;
}

.review-submit-scroll::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>