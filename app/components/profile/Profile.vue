<script setup lang="ts">
const { public: { email } } = useRuntimeConfig();
</script>

<template>
  <main
    id="profile"
    aria-label="Profile"
    class="w-full border-b border-line"
  >
    <section class="max-w-5xl mx-auto px-6 py-16 md:py-24">
      <div class="grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div class="max-w-2xl animate-fadeIn">
          <div class="flex items-center gap-3">
            <span class="h-px w-8 bg-accent" />
            <p class="text-xs font-medium uppercase tracking-widest text-muted">
              Senior Software Engineer · Frontend &amp; Infrastructure
            </p>
          </div>

          <h1
            aria-label="Konstantinos Paparas"
            class="mt-6 font-display text-[clamp(2.25rem,11vw,3rem)] md:text-7xl font-medium leading-[1.05] tracking-tight text-fg"
          >
            Konstantinos<br />Paparas
          </h1>

          <p class="mt-8 text-lg leading-relaxed text-body">
            I’m based in Berlin and have 15 years of experience building web, desktop and Android apps.
            At rotki, an open-source portfolio tracker, I’ve led frontend development with Vue and TypeScript,
            built the design system and managed production infrastructure and releases.
          </p>

          <p class="mt-6 border-l-2 border-accent pl-4 leading-relaxed text-body">
            <strong class="font-medium text-fg">Available from February 2027.</strong>
            I’m looking for an on-site or hybrid role in Berlin or a remote role within Germany.
            I prefer teams that work primarily in English.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              :href="email"
              class="rounded-md bg-fg px-4 py-2 text-sm font-medium text-bg hover:opacity-80"
            >
              Get in touch
            </a>
            <NuxtLink
              to="/cv"
              class="text-sm font-medium text-muted hover:text-fg transition-colors duration-200"
            >
              CV &amp; PDF &rarr;
            </NuxtLink>
            <a
              href="#projects"
              class="group inline-flex items-center gap-1.5 text-sm font-medium text-fg border-b border-accent pb-1 transition-colors duration-200 hover:text-accent"
            >
              View selected work
              <Icon
                name="heroicons:arrow-down-right"
                class="w-4 h-4 text-accent"
              />
            </a>
            <a
              href="#timeline"
              class="text-sm font-medium text-muted hover:text-fg transition-colors duration-200"
            >
              My journey &rarr;
            </a>
          </div>
        </div>

        <div class="hidden md:block shrink-0">
          <NuxtImg
            class="w-40 h-40 lg:w-48 lg:h-48 rounded-full object-cover ring-1 ring-line shadow-xl"
            src="/img/author.jpg"
            alt="Konstantinos Paparas"
            width="192"
            height="192"
          />
        </div>
      </div>
    </section>
  </main>
</template>
