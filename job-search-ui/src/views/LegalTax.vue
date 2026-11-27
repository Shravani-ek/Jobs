<script setup lang="ts">
import { computed, ref } from "vue";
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

import {
  FileText,
  ShieldCheck,
  Upload,
  ArrowLeft,
  ArrowRight,
} from "lucide-vue-next";

const emit = defineEmits<{
  (e: "back"): void;
  (e: "continue"): void;
}>();

/* ---------------------------------
   FORM DATA
--------------------------------- */

const cin = computed({
  get: () => registrationState.cin,
  set: (v: string) => { registrationState.cin = v; }
});
const llpin = computed({
  get: () => registrationState.llpin,
  set: (v: string) => { registrationState.llpin = v; }
});
const pan = computed({
  get: () => registrationState.pan,
  set: (v: string) => { registrationState.pan = v; }
});
const gstin = computed({
  get: () => registrationState.gstin,
  set: (v: string) => { registrationState.gstin = v; }
});
const udyam = computed({
  get: () => registrationState.udyam,
  set: (v: string) => { registrationState.udyam = v; }
});

const documentType = computed({
  get: () => registrationState.documentType,
  set: (v: string) => { registrationState.documentType = v; }
});
const documentNumber = computed({
  get: () => registrationState.documentNumber,
  set: (v: string) => { registrationState.documentNumber = v; }
});

const selectedFile = ref<File | null>(null);

/* ---------------------------------
   DOCUMENT OPTIONS
--------------------------------- */

const documentTypes = [
  "Certificate of Incorporation",
  "GST Registration Certificate",
  "PAN Card",
  "Udyam Registration",
  "Other Verification Document",
];

/* ---------------------------------
   LEGAL IDENTIFIER FIELDS
--------------------------------- */

const legalFields = [
  {
    id: "cin",
    label: "CIN (CORPORATE IDENTIFICATION NUMBER)",
    placeholder: "E.G. U72200MH2020PTC123456",
    model: cin,
    span: "col-span-1",
  },
  {
    id: "llpin",
    label: "LLPIN (FOR LLP COMPANIES)",
    placeholder: "E.G. AAA-1234",
    model: llpin,
    span: "col-span-1",
  },
  {
    id: "pan",
    label: "COMPANY PAN NUMBER",
    placeholder: "ABCDE1234F",
    model: pan,
    span: "col-span-1",
  },
  {
    id: "gstin",
    label: "GSTIN NUMBER",
    placeholder: "22AAAAA0000A1Z5",
    model: gstin,
    span: "col-span-1",
  },
  {
    id: "udyam",
    label: "UDYAM / MSME NUMBER",
    placeholder: "UDYAM-KR-00-0000000",
    model: udyam,
    span: "col-span-1",
  },
];

/* ---------------------------------
   FILE UPLOAD
--------------------------------- */

function handleFileUpload(event: Event) {
  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    selectedFile.value = input.files[0];
    registrationState.uploadedFileName = input.files[0].name;
  }
}

function openFilePicker() {
  const input = document.getElementById(
    "verification-file"
  ) as HTMLInputElement | null;

  input?.click();
}

/* ---------------------------------
   SANITIZATION
--------------------------------- */

function sanitizeInput(value: string) {
  return value.replace(/[<>]/g, "");
}

function updateField(
  field: {
    value: string;
  },
  event: Event
) {
  const target = event.target as HTMLInputElement;

  field.value = sanitizeInput(target.value);
}

</script>

<template>
  <div class="flex h-full min-h-0 w-full flex-1 overflow-hidden bg-slate-50">
    <div class="grid h-full min-h-0 w-full grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_380px]">

      <!-- =====================================================
           LEFT : LEGAL & TAX FORM
      ====================================================== -->

      <section
        class="flex h-full min-h-0 flex-col rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden"
      >
        <div class="legal-tax-scroll min-h-0 flex-1 overflow-y-auto p-6 pb-4">

        <!-- HEADER -->
        <div
          class="flex items-start gap-3 border-b border-slate-100 pb-5"
        >
          <div
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50"
          >
            <FileText class="h-5 w-5 text-violet-600" />
          </div>

          <div>
            <h2 class="text-md font-bold text-slate-900">
              Legal & Tax Identifiers
            </h2>

            <p class="mt-1 text-xs text-slate-500">
              Provide tax numbers & verification documents for employer
              verification.
            </p>
          </div>
        </div>

        <!-- =================================================
             VERIFICATION BANNER
        ================================================== -->

        <div
          class="mt-2 flex items-start gap-3 rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-3"
        >
          <ShieldCheck
            class="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
          />

          <p class="text-xs leading-5 text-indigo-700">
            <span class="font-bold">
              Verified Employer Badge:
            </span>

            Submitting valid GSTIN, PAN, or CIN speeds up account
            verification and earns a green checkmark badge on your
            job postings.
          </p>
        </div>

        <!-- =================================================
             LEGAL IDENTIFIERS
        ================================================== -->

        <div class="mt-4 grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">

          <div
            v-for="field in legalFields"
            :key="field.id"
            :class="field.span"
          >
            <label
              :for="field.id"
              class="mb-2 block text-xs font-bold tracking-wide text-slate-700"
            >
              {{ field.label }}
            </label>

            <input
              :id="field.id"
              :value="field.model.value"
              :placeholder="field.placeholder"
              @input="updateField(field.model, $event)"
              type="text"
              class="h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

        </div>

        <!-- =================================================
             VERIFICATION DOCUMENT HEADER
        ================================================== -->

        <div class=" mt-3 flex items-center gap-2">
          <Upload class="h-3 w-3 text-violet-600" />

          <h3
            class="text-sm font-bold tracking-wide text-slate-800"
          >
            VERIFICATION DOCUMENT UPLOAD
          </h3>
        </div>

        <!-- DOCUMENT FIELDS -->

        <div
          class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"
        >

          <!-- DOCUMENT TYPE -->

          <div>
            <label
              class="mb-2 block text-xs font-bold text-slate-700"
            >
              Document Type
            </label>

            <div class="relative">
              <select
                v-model="documentType"
                class="h-8 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-10 text-sm text-slate-800 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              >
                <option value="" disabled selected>Select document type</option>
                <option
                  v-for="type in documentTypes"
                  :key="type"
                  :value="type"
                >
                  {{ type }}
                </option>
              </select>

              <div
                class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
              >
                <svg
                  class="h-4 w-4 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </div>
            </div>
          </div>

          <!-- DOCUMENT NUMBER -->

          <div>
            <label
              for="documentNumber"
              class="mb-1 mt-1 block text-xs font-bold text-slate-700"
            >
              Document Number
            </label>

            <input
              id="documentNumber"
              v-model="documentNumber"
              type="text"
              placeholder="e.g. Cert / License No."
              class="h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              @input="
                documentNumber = sanitizeInput(
                  documentNumber
                )
              "
            />
          </div>

        </div>

        <!-- =================================================
             FILE UPLOAD
        ================================================== -->

        <input
          id="verification-file"
          type="file"
          accept=".pdf,.png,.jpg,.jpeg"
          class="hidden"
          @change="handleFileUpload"
        />

        <div
          class="mt-4 flex min-h-[170px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/40 px-5 py-6 text-center transition hover:border-violet-300 hover:bg-violet-50/30"
          @click="openFilePicker"
        >

          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-violet-50"
          >
            <Upload class="h-6 w-6 text-violet-500" />
          </div>

          <p class="mt-3 text-xs font-bold text-slate-800">
            {{
              selectedFile
                ? selectedFile.name
                : "Upload Certificate or Verification Document"
            }}
          </p>

          <p class="mt-1 text-[11px] text-slate-400">
            PDF, PNG, or JPG up to 10MB
          </p>

          <button
            type="button"
            class="mt-3 rounded-full bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-100"
            @click.stop="openFilePicker"
          >
            Browse File
          </button>

        </div>

        </div>
        <!-- =================================================
             FOOTER BUTTONS (FIXED AT BOTTOM)
        ================================================== -->
        <div class="shrink-0 sticky bottom-0 z-20 flex items-center justify-between border-t border-slate-200 bg-white px-4 sm:px-5 py-2 rounded-b-lg shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
          <button
            type="button"
            @click="emit('back')"
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft class="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            @click="emit('continue')"
            class="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4338CA] focus:outline-none focus:ring-2 focus:ring-indigo-200 cursor-pointer"
          >
            <span>Save &amp; Continue</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </button>
        </div>
      </section>


      <!-- =====================================================
           RIGHT : LIVE CARD PREVIEW
      ====================================================== -->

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
.legal-tax-scroll {
  scrollbar-color: #cbd5e1 transparent;
  scrollbar-width: thin;
}

.legal-tax-scroll::-webkit-scrollbar {
  width: 6px;
}

.legal-tax-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.legal-tax-scroll::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 999px;
}

.legal-tax-scroll::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>