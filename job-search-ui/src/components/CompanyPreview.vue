<script setup lang="ts">
import { computed } from "vue";
import {
  Eye,
  Check,
  Globe,
  MapPin,
  Users,
  Calendar,
  Building2,
  ShieldCheck,
} from "lucide-vue-next";

const props = withDefaults(
  defineProps<{
    companyName?: string;
    industry?: string;
    legalInfo?: string;
    tagline?: string;
    location?: string;
    companySize?: string;
    organizationType?: string;
    foundedYear?: string | number;
    website?: string;
    websiteDisplay?: string;
    logoUrl?: string;
    coverUrl?: string;
    taxStatus?: string;
    profileLabel?: string;
    verified?: boolean;
  }>(),
  {
    companyName: "",
    industry: "",
    legalInfo: "",
    tagline: "",
    location: "",
    companySize: "",
    organizationType: "",
    foundedYear: "",
    website: "",
    websiteDisplay: "",
    logoUrl: "",
    coverUrl: "",
    taxStatus: "",
    profileLabel: "Company Profile",
    verified: false,
  }
);

const displayInitials = computed(() => {
  const name = props.companyName ? String(props.companyName).trim() : "";
  if (!name || name.toLowerCase() === "company name") return "";
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
});

const displayTagline = computed(() => {
  return props.tagline ? String(props.tagline).trim() : "";
});

const displayWebsite = computed(() => {
  if (props.websiteDisplay && String(props.websiteDisplay).trim()) {
    return String(props.websiteDisplay).trim();
  }
  if (!props.website || !String(props.website).trim()) return "";
  return String(props.website).trim().replace(/^https?:\/\//i, "").replace(/\/$/, "");
});

const displayLocation = computed(() => {
  return props.location ? String(props.location).trim() : "";
});

const displaySize = computed(() => {
  return props.companySize ? String(props.companySize).trim() : "";
});

const displayYear = computed(() => {
  if (props.foundedYear === undefined || props.foundedYear === null || props.foundedYear === "") return "";
  return String(props.foundedYear).trim();
});
</script>

<template>
  <div class="space-y-4 select-none">
    <!-- Main Live Preview Card Container -->
    <div class="rounded-lg border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
      <!-- Header -->
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-start gap-3">
          <Eye class="h-4 w-4 text-violet-600 shrink-0 mt-0.5" />
          <div>
            <h2 class="text-base sm:text-sm font-bold text-slate-900 leading-tight">
              Live Preview
            </h2>
            <p class="text-xs text-slate-500 font-normal mt-0.5">
              How your company page will look on NxtTurn
            </p>
          </div>
        </div>
      </div>

      <!-- Hero Banner Preview Card -->
      <div
        class="mt-3 sm:mt-4 relative overflow-hidden rounded-lg bg-slate-900 min-h-[210px] sm:min-h-[220px] p-5 sm:p-6 flex flex-col justify-between shadow-md transition-all duration-300"
        :style="props.coverUrl ? {
          backgroundImage: `url('${props.coverUrl}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        } : {}"
      >
        <!-- Atmospheric Dark Navy Gradient Overlay -->
        <div
          class="absolute inset-0 bg-gradient-to-r from-[#0b172e]/95 via-[#112344]/80 via-45% to-[#112344]/30 pointer-events-none"
        />

        <!-- Center / Lower Branding -->
        <div class="relative z-10 flex items-center gap-3.5 sm:gap-4 my-auto pt-2">
          <!-- Logo Box -->
          <div
            class="flex h-13 w-13 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-lg ring-1 ring-black/5"
          >
            <img
              v-if="props.logoUrl"
              :src="props.logoUrl"
              alt="Company Logo"
              class="h-full w-full object-contain rounded-xl"
            />
            <span
              v-else-if="displayInitials"
              class="text-xl sm:text-xl font-black bg-gradient-to-br from-[#2563EB] via-indigo-600 to-violet-600 bg-clip-text text-transparent"
            >
              {{ displayInitials }}
            </span>
            <Building2
              v-else
              class="h-6 w-6 text-slate-400"
            />
          </div>

          <!-- Name & Tagline -->
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <h3
                class="text-lg sm:text-xl font-bold tracking-tight leading-tight truncate transition-colors"
                :class="props.companyName ? 'text-white' : 'text-slate-400 font-medium italic'"
              >
                {{ props.companyName || 'Company Name' }}
              </h3>
              <span
                v-if="props.verified"
                class="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xs"
                title="Verified Employer"
              >
                <Check class="h-2.5 w-2.5 stroke-[3]" />
              </span>
            </div>

            <p
              class="text-xs sm:text-[13px] mt-1 leading-snug line-clamp-2 transition-colors"
              :class="displayTagline ? 'text-slate-200/90 font-normal' : 'text-slate-400/80 italic font-normal'"
            >
              {{ displayTagline || 'Company tagline will appear here' }}
            </p>
          </div>
        </div>

        <!-- Bottom Metadata Row -->
        <div
          class="relative z-10 mt-4 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1 text-[11px] sm:text-xs font-medium"
        >
          <!-- Website -->
          <span
            class="flex items-center gap-1.5 transition-colors"
            :class="displayWebsite ? 'text-slate-200/90' : 'text-slate-400/70'"
          >
            <Globe
              class="h-3.5 w-3.5 shrink-0"
              :class="displayWebsite ? 'text-slate-300' : 'text-slate-500'"
            />
            <span>{{ displayWebsite || 'Website not added' }}</span>
          </span>

          <!-- Location -->
          <span
            class="flex items-center gap-1.5 transition-colors"
            :class="displayLocation ? 'text-slate-200/90' : 'text-slate-400/70'"
          >
            <MapPin
              class="h-3.5 w-3.5 shrink-0"
              :class="displayLocation ? 'text-slate-300' : 'text-slate-500'"
            />
            <span>{{ displayLocation || 'Location not set' }}</span>
          </span>

          <!-- Company Size -->
          <span
            class="flex items-center gap-1.5 transition-colors"
            :class="displaySize ? 'text-slate-200/90' : 'text-slate-400/70'"
          >
            <Users
              class="h-3.5 w-3.5 shrink-0"
              :class="displaySize ? 'text-slate-300' : 'text-slate-500'"
            />
            <span>{{ displaySize || 'Size not specified' }}</span>
          </span>

          <!-- Founded Year -->
          <span
            class="flex items-center gap-1.5 transition-colors"
            :class="displayYear ? 'text-slate-200/90' : 'text-slate-400/70'"
          >
            <Calendar
              class="h-3.5 w-3.5 shrink-0"
              :class="displayYear ? 'text-slate-300' : 'text-slate-500'"
            />
            <span>{{ displayYear ? `Est. ${displayYear}` : 'Year not set' }}</span>
          </span>
        </div>
      </div>
    </div>

    <!-- Native DOM Instant Sanitization Card -->
    <div class="rounded-lg border border-violet-100 bg-[#f8faff] p-5 shadow-xs">
      <div class="flex items-center gap-2.5">
        <ShieldCheck class="h-6 w-6 text-violet-600 shrink-0" />
        <h3 class="text-sm font-bold text-violet-950">
          Native DOM Instant Sanitization
        </h3>
      </div>
      <div class="mt-3.5 space-y-2.5 pl-0.5">
        <div class="flex items-center gap-2.5 text-xs font-medium text-slate-700">
          <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white shadow-xs">
            <Check class="h-2.5 w-2.5 stroke-[3]" />
          </span>
          <span>Invalid characters stripped instantly on keystroke</span>
        </div>
        <div class="flex items-center gap-2.5 text-xs font-medium text-slate-700">
          <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white shadow-xs">
            <Check class="h-2.5 w-2.5 stroke-[3]" />
          </span>
          <span>Search bar blocks special symbols</span>
        </div>
        <div class="flex items-center gap-2.5 text-xs font-medium text-slate-700">
          <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white shadow-xs">
            <Check class="h-2.5 w-2.5 stroke-[3]" />
          </span>
          <span>PAN, GSTIN &amp; Phone strictly filtered per field rules</span>
        </div>
      </div>
    </div>
  </div>
</template>
