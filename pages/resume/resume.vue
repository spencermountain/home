<script setup>
import './theme.css'
import Card from './lib/Card.vue'
import Top from './lib/Top.vue'
import Split from './lib/Split.vue'
import Bullets from './lib/Bullets.vue'
import Work from './lib/Work.vue'
import Repo from './lib/Repo.vue'
import { basics } from './data.js'
import bullets from './data/bullets.js'
import jobs from './data/work-history.js'
import projects from './data/projects.js'

defineProps({ clip: Boolean })
</script>

<template>
  <!-- the printable resume, on its own. takes all the width it's given -->
  <div class="resume-theme col w-full grow font-(family-name:--font-body) text-black">
    <Card :clip="clip">
      <Top :email="basics.email">
        <!-- two columns: name + subtitle on the left, location on the right -->
        <div class="flex w-full items-start justify-between gap-4">
          <div class="col-left">
            <h1 class="text-3xl font-bold">{{ basics.name }}</h1>
            <p class="font-light">{{ basics.label }}</p>
          </div>
          <div class="col-right shrink-0">
            <p class="text-sm">{{ basics.location.city }}, Canada</p>
            <a href="https://spencermountain.dev" class="text-sm">spencermountain.dev</a>
            <div class="flex gap-2">
              <a href="https://github.com/spencermountain" class="text-sm">github.com</a>
              <a href="https://tangled.org/spencermountain.dev" class="text-sm">tangled.org</a>
              <!-- <a href="https://linkedin.com/in/spencermountain" class="text-sm">linkedIn</a> -->
            </div>
          </div>
        </div>
        <!-- full-width description -->
        <p class="w-full">
          {{ basics.intro.pre }}<a :href="basics.intro.url">{{ basics.intro.link }}</a
          >{{ basics.intro.post }}
        </p>
        <Bullets :items="bullets" />
      </Top>

      <Split class="mt-6">
        <template #left><Work :jobs="jobs" /></template>
        <template #right>
          <div class="col-left w-full gap-3">
            <Repo v-for="p in projects" :key="p.name" :repo="p" />
          </div>
        </template>
      </Split>
    </Card>
  </div>
</template>
