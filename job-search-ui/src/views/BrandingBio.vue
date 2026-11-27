<script setup lang="ts">
import { computed, ref } from "vue";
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
  Palette,
  ImagePlus,
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  Check,
  Trash2,
} from "lucide-vue-next";
import CompanyPreview from "../components/CompanyPreview.vue";

/* ---------------------------------
   EMITS
--------------------------------- */

const emit = defineEmits<{
  (e: "back"): void;
  (e: "continue"): void;
}>();

/* ---------------------------------
   FORM DATA
--------------------------------- */

const tagline = computed({
  get: () => registrationState.tagline,
  set: (v: string) => { registrationState.tagline = v; }
});
const aboutCompany = computed({
  get: () => registrationState.aboutCompany,
  set: (v: string) => { registrationState.aboutCompany = v; }
});

const website = computed({
  get: () => registrationState.website,
  set: (v: string) => { registrationState.website = v; }
});

const selectedLogo = ref<File | null>(null);
const selectedCover = ref<File | null>(null);
const coverPreviewUrl = ref<string>(registrationState.coverUrl || "");

/* ---------------------------------
   BRANDING FIELDS
--------------------------------- */

const brandingFields = [
  {
    id: "tagline",
    label: "COMPANY TAGLINE",
    placeholder: "e.g. Building the future, one solution at a time",
    type: "text",
    model: tagline,
  },
  {
    id: "website",
    label: "COMPANY WEBSITE",
    placeholder: "https://www.yourcompany.com",
    type: "url",
    model: website,
  },
];


/* ---------------------------------
   SANITIZATION
--------------------------------- */

function sanitizeInput(value: string) {
  return value.replace(/[<>]/g, "");
}

function updateField(
  field: { value: string },
  event: Event
) {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement;

  field.value = sanitizeInput(target.value);
}

/* ---------------------------------
   LOGO UPLOAD & REMOVE
--------------------------------- */

function handleLogoUpload(event: Event) {
  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    selectedLogo.value = input.files[0];
    registrationState.logoUrl = URL.createObjectURL(input.files[0]);
  }
}

function openLogoPicker() {
  const input = document.getElementById(
    "company-logo"
  ) as HTMLInputElement | null;

  input?.click();
}

function removeLogo() {
  selectedLogo.value = null;
  registrationState.logoUrl = "";
  const input = document.getElementById(
    "company-logo"
  ) as HTMLInputElement | null;
  if (input) {
    input.value = "";
  }
}

/* ---------------------------------
   LOGO PREVIEW
--------------------------------- */

const logoPreview = computed(() => {
  if (registrationState.logoUrl) return registrationState.logoUrl;
  if (!selectedLogo.value) {
    return "";
  }

  return URL.createObjectURL(selectedLogo.value);
});

/* ---------------------------------
   COVER IMAGE UPLOAD & PRESETS
--------------------------------- */

const coverPresets = [
  { id: "office", name: "Modern Office", url: "/images/office-banner.jpg" },
  { id: "building", name: "Corporate Tower", url: "/images/company-building.jpg" },
];

function handleCoverUpload(event: Event) {
  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    const file = input.files[0];
    selectedCover.value = file;
    coverPreviewUrl.value = URL.createObjectURL(file);
    registrationState.coverUrl = coverPreviewUrl.value;
  }
}

function openCoverPicker() {
  const input = document.getElementById(
    "company-cover"
  ) as HTMLInputElement | null;

  input?.click();
}

function removeCover() {
  selectedCover.value = null;
  coverPreviewUrl.value = "";
  registrationState.coverUrl = "";
  const input = document.getElementById(
    "company-cover"
  ) as HTMLInputElement | null;
  if (input) {
    input.value = "";
  }
}

function selectPresetCover(url: string) {
  selectedCover.value = null;
  coverPreviewUrl.value = url;
  registrationState.coverUrl = url;
}

const activeCoverUrl = computed(() => {
  return registrationState.coverUrl || "";
});
</script>

<template>
  <div class="flex h-full min-h-0 w-full flex-1 overflow-hidden bg-slate-50">

    <div
      class="grid h-full min-h-0 w-full grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_380px]"
    >

      <!-- =====================================================
           LEFT : BRANDING & BIO FORM
      ====================================================== -->

      <section
        class="flex h-full min-h-0 flex-col rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden"
      >
        <div class="branding-bio-scroll min-h-0 flex-1 overflow-y-auto p-6 pb-4">

        <!-- HEADER -->

        <div
          class="flex items-start gap-3 border-b border-slate-100 pb-5"
        >
          <div
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50"
          >
            <Palette class="h-5 w-5 text-violet-600" />
          </div>

          <div>
            <h2 class="text-md font-bold text-slate-900">
              Branding & Bio
            </h2>

            <p class="text-xs text-slate-500">
              Add your company branding and information to attract
              the right candidates.
            </p>
          </div>
        </div>


        <!-- =================================================
             COMPANY LOGO
        ================================================== -->

        <div class="mt-1">

          <label
            class="mb-2 block text-xs font-bold tracking-wide text-slate-700"
          >
            COMPANY LOGO
          </label>

          <div class="flex items-center gap-4">

            <!-- LOGO PREVIEW -->

            <div
              class="flex h-15 w-15 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-violet-50"
            >

              <img
                v-if="logoPreview"
                :src="logoPreview"
                alt="Company logo"
                class="h-full w-full object-cover"
              />

              <Building2
                v-else
                class="h-9 w-9 text-violet-600"
              />

            </div>

            <!-- UPLOAD -->

            <div>

              <input
                id="company-logo"
                type="file"
                accept=".png,.jpg,.jpeg,.webp"
                class="hidden"
                @change="handleLogoUpload"
              />

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  @click="openLogoPicker"
                  class="inline-flex h-8 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
                >
                  <ImagePlus class="h-4 w-4 text-violet-600" />

                  {{
                    selectedLogo
                      ? "Change Logo"
                      : "Upload Logo"
                  }}
                </button>

                <button
                  v-if="selectedLogo"
                  type="button"
                  @click="removeLogo"
                  class="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-rose-600 transition hover:bg-rose-50 cursor-pointer"
                  title="Remove logo"
                >
                  <Trash2 class="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>

              <p class="mt-1 text-[11px] text-slate-400">
                PNG, JPG or WEBP. Recommended 400 × 400px.
              </p>

            </div>

          </div>

        </div>

        <!-- =================================================
             COVER IMAGE / BANNER
        ================================================== -->
        <div class="mt-4 pt-4 border-t border-slate-100">
          <div class="flex items-center justify-between mb-2">
            <div>
              <label class="block text-xs font-bold tracking-wide text-slate-700">
                COVER IMAGE / BANNER
              </label>
              <p class="text-[11px] text-slate-500">
                Prominent hero banner displayed on your public employer profile &amp; live preview.
              </p>
            </div>
            <span
              v-if="coverPreviewUrl"
              class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200"
            >
              <Check class="h-3 w-3" />
              <span>Cover active</span>
            </span>
          </div>

          <!-- Cover Preview & Controls -->
          <div
            class="relative h-32 sm:h-36 w-full rounded-lg border border-slate-200 overflow-hidden bg-slate-900 group shadow-xs"
          >
            <!-- Background Image -->
            <img
              v-if="activeCoverUrl"
              :src="activeCoverUrl"
              alt="Company cover banner preview"
              class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
            />
            <div
              v-else
              class="h-full w-full bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 flex items-center justify-center"
            >
              <div class="text-center text-slate-400 text-xs">
                <ImagePlus class="h-5 w-5 mx-auto mb-1 text-slate-500" />
                <span>No cover banner chosen yet</span>
              </div>
            </div>

            <!-- Subtle Gradient & Controls Overlay -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-black/20 flex flex-col justify-between p-3"
            >
              <!-- Top bar tags -->
              <div class="flex items-center justify-between">
                <span class="rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                  {{ selectedCover ? 'Custom Upload' : (coverPreviewUrl ? 'Preset Selected' : 'No Cover Selected') }}
                </span>
                <span class="text-[10px] text-slate-300 font-medium bg-black/50 px-2 py-0.5 rounded backdrop-blur-xs">
                  1200 × 350
                </span>
              </div>

              <!-- Bottom Actions Bar -->
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-2">
                  <input
                    id="company-cover"
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp"
                    class="hidden"
                    @change="handleCoverUpload"
                  />

                  <button
                    type="button"
                    @click="openCoverPicker"
                    class="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/95 px-3 text-xs font-semibold text-slate-800 shadow-md backdrop-blur-xs transition hover:bg-white hover:text-violet-600 cursor-pointer"
                  >
                    <ImagePlus class="h-3.5 w-3.5 text-violet-600" />
                    <span>{{ selectedCover ? 'Change Cover' : 'Upload Cover Image' }}</span>
                  </button>

                  <button
                    v-if="coverPreviewUrl"
                    type="button"
                    @click="removeCover"
                    class="inline-flex h-8 items-center gap-1 rounded-lg bg-black/60 px-2.5 text-xs font-semibold text-rose-300 shadow-md backdrop-blur-xs transition hover:bg-rose-600 hover:text-white cursor-pointer"
                    title="Remove cover banner"
                  >
                    <Trash2 class="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <!-- Presets -->
                <div class="flex items-center gap-1.5">
                  <span class="text-[10px] text-slate-300 hidden sm:inline">Presets:</span>
                  <button
                    v-for="preset in coverPresets"
                    :key="preset.id"
                    type="button"
                    @click="selectPresetCover(preset.url)"
                    class="rounded-md px-2 py-1 text-[10px] font-semibold transition cursor-pointer backdrop-blur-xs"
                    :class="
                      activeCoverUrl === preset.url && !selectedCover
                        ? 'bg-violet-600 text-white shadow-xs'
                        : 'bg-black/50 text-slate-200 hover:bg-black/70 hover:text-white'
                    "
                  >
                    {{ preset.name }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p class="mt-1.5 text-[11px] text-slate-400">
            Recommended dimensions: 1200 × 350px. Supports PNG, JPG, or WEBP (Max 5MB).
          </p>
        </div>


        <!-- =================================================
             BRANDING FIELDS
        ================================================== -->

        <div
          class="mt-3 grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2"
        >

          <div
            v-for="field in brandingFields"
            :key="field.id"
            :class="
              field.id === 'tagline'
                ? 'md:col-span-2'
                : ''
            "
          >

            <label
              :for="field.id"
              class="mb-1 block text-xs font-bold tracking-wide text-slate-700"
            >
              {{ field.label }}
            </label>

            <input
              :id="field.id"
              :type="field.type"
              :value="field.model.value"
              :placeholder="field.placeholder"
              @input="updateField(field.model, $event)"
              class="h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />

          </div>

        </div>


        <!-- =================================================
             ABOUT COMPANY
        ================================================== -->

        <div class="mt-3">

          <label
            for="aboutCompany"
            class="mb-1 block text-xs font-bold tracking-wide text-slate-700"
          >
            ABOUT YOUR COMPANY
          </label>

          <textarea
            id="aboutCompany"
            :value="aboutCompany"
            @input="updateField({ value: aboutCompany }, $event)"
            rows="3"
            maxlength="500"
            placeholder="Tell candidates about your company, culture, mission and what makes your organization unique..."
            class="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          ></textarea>

          <div class="flex justify-end">
            <span class="text-[10px] text-slate-400">
              {{ aboutCompany.length }}/500
            </span>
          </div>

        </div>

        <!-- =================================================
             TIP
        ================================================== -->

        <div
          class="mt-6 flex items-start gap-3 rounded-xl bg-violet-50 px-4 py-3"
        >

          <Eye
            class="mt-0.5 h-4 w-4 shrink-0 text-violet-600"
          />

          <p class="text-xs leading-5 text-violet-700">
            <span class="font-bold">
              Tip:
            </span>

            A clear company description and professional branding
            helps candidates understand your organization before
            applying.
          </p>

        </div>


        </div>
        <!-- =================================================
             FOOTER (FIXED AT BOTTOM)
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
.branding-bio-scroll {
  scrollbar-color: #cbd5e1 transparent;
  scrollbar-width: thin;
}

.branding-bio-scroll::-webkit-scrollbar {
  width: 6px;
}

.branding-bio-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.branding-bio-scroll::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 999px;
}

.branding-bio-scroll::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>