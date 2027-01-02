<template>
  <LayoutSection
    title="Latest Alternatives"
    description="Pick the app you use today and look for a replacement that solves the problem behind your switch."
  >
    <AlternativesGrid :alternatives="getFeaturedAlternatives(6, 'desc')" />
  </LayoutSection>
</template>

<script setup lang="ts">
const { getFeaturedAlternatives } = useAlternatives()
</script>