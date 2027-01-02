<template>
  <LayoutSection v-if="tool.features?.length" title="Key features">
    <div class="features">
      <ToolFeatureCard
        v-for="feature in tool.features"
        :key="feature.title"
        :icon="feature.icon"
        :title="feature.title"
        :description="feature.description"
      />
    </div>
  </LayoutSection>
</template>

<script setup lang="ts">
import type { Tool } from '~/types/tool'

defineProps<{ tool: Tool }>()
</script>

<style scoped lang="scss">
.features {
  display: grid;
  gap: var(--space-0-75);
  grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr));
}
</style>
