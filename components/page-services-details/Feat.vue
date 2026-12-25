<template>
  <section class="feat pd-how section-padding">
    <div class="container">
      <div class="sec-head mb-60">
        <h6 class="sub-title main-color mb-10">Our approach</h6>
        <div class="d-flex align-items-center">
          <h2 class="fw-600">How It <span class="fw-200">Works</span></h2>
          <NuxtLink to="/page-services" class="butn butn-sm butn-bord radius-30 ml-auto"><span>View All</span></NuxtLink>
        </div>
      </div>
      <ol class="pd-steps">
        <li v-for="(s, i) in steps" :key="s[0]">
          <span class="pd-num">0{{ i + 1 }}</span>
          <h6>{{ s[0] }}</h6>
          <p>{{ s[1] }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
<script setup>
const steps = [
  ['Strategy & Audit', 'We analyze your current presence and market position to build a tailored roadmap for growth.'],
  ['Campaign Setup', 'Precise targeting and creative ad setup across Meta, Google, and other relevant channels.'],
  ['Optimization', 'Continuous monitoring and A/B testing to lower costs and maximize conversion rates.'],
  ['Scale & Report', 'Scaling winning campaigns while providing transparent, data-driven performance reports.'],
];
</script>
