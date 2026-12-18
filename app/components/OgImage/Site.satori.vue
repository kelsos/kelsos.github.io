<script setup lang="ts">
const { title, description } = defineProps<{
  title?: string;
  description?: string;
}>();
</script>

<template>
  <div
    class="flex h-full w-full flex-col justify-between bg-neutral-800 p-16"
  >
    <!-- Header -->
    <div class="flex items-center gap-5">
      <img
        src="/img/author.jpg"
        width="80"
        height="80"
        class="h-20 w-20 rounded-full object-cover"
      />
      <div class="flex flex-col leading-tight">
        <span class="text-3xl font-bold text-white leading-tight">
          Konstantinos Paparas
        </span>
        <span class="text-xl text-neutral-400 leading-tight">
          kelsos.net
        </span>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col justify-center">
      <h1 class="text-6xl font-light leading-tight tracking-tight text-white mb-6">
        {{ title || 'Privacy-First Open Source Software Engineer' }}
      </h1>
      <p class="text-2xl text-neutral-400 max-w-4xl">
        {{ description || 'Vue.js, TypeScript and Kotlin. Open to on-site or hybrid roles in Berlin and remote roles within Germany.' }}
      </p>
    </div>

    <!-- Footer -->
    <div class="flex justify-between items-end">
      <div class="flex gap-6">
        <div class="text-neutral-400">
          <span class="text-neutral-500">Tech:</span>
          <span class="text-neutral-300">Vue.js · TypeScript · Kotlin · Python</span>
        </div>
      </div>
      <div class="text-neutral-500">
        Berlin, Germany
      </div>
    </div>
  </div>
</template>
