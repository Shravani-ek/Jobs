<script setup lang="ts">
import { ref, computed } from "vue";
import {
  ArrowLeft,
  ArrowRight,
  Share2,
  ImagePlus,
  Trash2,
  Check,
} from "lucide-vue-next";

export interface BrandingBioForm {
  mission: string;
  vision: string;
  culture: string;
  linkedin: string;
  twitter: string;
  github: string;
  coverUrl?: string;
}

const props = defineProps<{
  form: BrandingBioForm;
}>();

const emit = defineEmits<{
  (e: "back"): void;
  (e: "continue"): void;
}>();

const fileInputRef = ref<HTMLInputElement | null>(null);

const coverPresets = [
  { id: "office", name: "Modern Office", url: "/images/office-banner.jpg" },
  { id: "building", name: "Corporate Tower", url: "/images/company-building.jpg" },
];

function triggerCoverUpload() {
  fileInputRef.value?.click();
}

function handleCoverChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        props.form.coverUrl = e.target.result as string;
      }
    };
    reader.readAsDataURL(file);
  }
}

function removeCover() {
  props.form.coverUrl = "";
  if (fileInputRef.value) {
    fileInputRef.value.value = "";
  }
}

function selectPresetCover(url: string) {
  props.form.coverUrl = url;
}

const currentCover = computed(() => {
  return props.form.coverUrl || "/images/office-banner.jpg";
});
</script>

<template>
  <section class="p-5 sm:p-6 pb-0 sm:pb-0">
    <!-- Form Content -->
    <div class="space-y-5">
      <!-- Hidden File Input -->
      <input
        ref="fileInputRef"
        type="file"
        accept="image/png,image/jpeg,image/webp"
        class="hidden"
        @change="handleCoverChange"
      />

      <!-- Cover Image Banner Upload Section -->
      <div>
        <div class="flex items-center justify-between mb-1.5">
          <label class="block text-xs font-bold uppercase tracking-wide text-slate-600">
            Company Cover Image / Banner
          </label>
          <span
            v-if="form.coverUrl"
            class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200"
          >
            <Check class="h-3 w-3" />
            <span>Active</span>
          </span>
        </div>

        <div class="relative h-32 sm:h-36 w-full rounded-lg border border-slate-200 overflow-hidden bg-slate-900 group shadow-xs">
          <img
            :src="currentCover"
            alt="Company cover banner"
            class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />

          <!-- Gradient & Controls Overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-black/20 flex flex-col justify-between p-3">
            <div class="flex items-center justify-between">
              <span class="rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                {{ form.coverUrl ? 'Custom Cover' : 'Default Banner' }}
              </span>
              <span class="text-[10px] text-slate-300 font-medium bg-black/50 px-2 py-0.5 rounded backdrop-blur-xs">
                1200 × 350
              </span>
            </div>

            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  @click="triggerCoverUpload"
                  class="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/95 px-3 text-xs font-semibold text-slate-800 shadow-md backdrop-blur-xs transition hover:bg-white hover:text-violet-600 cursor-pointer"
                >
                  <ImagePlus class="h-3.5 w-3.5 text-violet-600" />
                  <span>{{ form.coverUrl ? 'Change Cover' : 'Upload Cover Image' }}</span>
                </button>

                <button
                  v-if="form.coverUrl"
                  type="button"
                  @click="removeCover"
                  class="inline-flex h-8 items-center gap-1 rounded-lg bg-black/60 px-2.5 text-xs font-semibold text-rose-300 shadow-md backdrop-blur-xs transition hover:bg-rose-600 hover:text-white cursor-pointer"
                  title="Reset to default banner"
                >
                  <Trash2 class="h-3.5 w-3.5" />
                  <span>Reset</span>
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
                    form.coverUrl === preset.url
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
          Recommended: 1200 × 350px. Appears as the top banner on your company dashboard and public profile.
        </p>
      </div>
      <!-- Mission & Vision -->
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <!-- Mission -->
        <div>
          <label class="block text-xs font-bold uppercase tracking-wide text-slate-600">
            Company Mission
          </label>
          <textarea
            v-model="form.mission"
            rows="3"
            placeholder="e.g. Empowering businesses through world-class engineering and intuitive design."
            class="mt-1.5 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
          ></textarea>
        </div>

        <!-- Vision -->
        <div>
          <label class="block text-xs font-bold uppercase tracking-wide text-slate-600">
            Company Vision
          </label>
          <textarea
            v-model="form.vision"
            rows="3"
            placeholder="e.g. To be the premier digital transformation partner for high-growth global innovators."
            class="mt-1.5 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
          ></textarea>
        </div>
      </div>

      <!-- Company Culture & Perks -->
      <div>
        <label class="block text-xs font-bold uppercase tracking-wide text-slate-600">
          Workplace Culture &amp; Values
        </label>
        <textarea
          v-model="form.culture"
          rows="3"
          placeholder="e.g. Collaborative, async-first environment prioritizing psychological safety, rapid iteration, and work-life harmony."
          class="mt-1.5 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
        ></textarea>
      </div>

      <!-- Social Presence -->
      <div class="pt-2 border-t border-slate-100">
        <div class="flex items-center gap-2 mb-3">
          <Share2 class="h-4 w-4 text-[#4F46E5]" />
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">
            Social &amp; Developer Profiles
          </h3>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <!-- LinkedIn -->
          <div>
            <label class="block text-xs font-medium text-slate-600">LinkedIn URL</label>
            <input
              v-model="form.linkedin"
              type="url"
              placeholder="linkedin.com/company/webartifacts"
              class="mt-1.5 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <!-- Twitter / X -->
          <div>
            <label class="block text-xs font-medium text-slate-600">Twitter / X URL</label>
            <input
              v-model="form.twitter"
              type="url"
              placeholder="x.com/webartifacts"
              class="mt-1.5 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <!-- GitHub -->
          <div>
            <label class="block text-xs font-medium text-slate-600">GitHub / Open Source</label>
            <input
              v-model="form.github"
              type="url"
              placeholder="github.com/webartifacts"
              class="mt-1.5 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>
      </div>

      <!-- Action Buttons (Sticky Fixed at Bottom) -->
      <div class="sticky bottom-0 z-10 mt-4 -mx-5 sm:-mx-6 flex items-center justify-between border-t border-slate-200 bg-white px-4 sm:px-6 py-2 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] rounded-b-lg">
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
    </div>
  </section>
</template>
