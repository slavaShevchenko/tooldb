<template>
  <LayoutSection
    title="Latest Comparisons"
    description="See where two products handle the same task differently and which trade-offs matter for your team."
  >
    <ComparisonGrid :comparisons="latestComparisons" />
  </LayoutSection>
</template>

<script setup lang="ts">
const { getComparisons } = useComparisons()

const latestComparisons = computed(() => getComparisons().slice(0, 6))
</script>
