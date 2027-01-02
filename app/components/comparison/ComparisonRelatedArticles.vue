<template>
  <LayoutSection title="Related comparisons">
    <ComparisonGrid :comparisons="relatedComparisons" />
  </LayoutSection>
</template>

<script setup lang="ts">
import type { ComparisonPage } from '~/types/comparison'

defineProps<{
  relatedComparisons: ComparisonPage[]
}>()
</script>
