<template>
  <section class="pd-cases section-padding">
    <div class="container">
      <div class="sec-head mb-60">
        <h6 class="sub-title main-color mb-10">Discover our cases</h6>
        <h3>Client Results</h3>
      </div>
      <div class="pd-case-grid">
        <a v-for="c in cases" :key="c.screenshot" class="pd-case" :href="c.screenshot" target="_blank" rel="noopener">
          <span class="pd-shot"><img :src="c.screenshot" :alt="c.name" loading="lazy" /></span>
          <h5>{{ c.name }}</h5>
          <p>{{ c.desc }}</p>
        </a>
      </div>
    </div>
  </section>
</template>
<script setup>
import cases from '@/data/testimonials';
</script>
