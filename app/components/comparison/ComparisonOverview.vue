<template>
  <LayoutSection
    :title="comparison.overview.title"
    :description="comparison.overview.description === comparison.description ? undefined : comparison.overview.description"
  >
    <div class="overview-grid">
      <div
        v-for="tool in comparisonTools"
        :key="tool.slug"
        class="overview-card"
      >
        <div class="card-header">
          <img
            :src="tool.logo"
            :alt="tool.name"
            class="tool-logo"
            loading="lazy"
          >

          <div class="tool-info">
            <h3 class="tool-name">
              {{ tool.name }}
            </h3>

            <p class="tool-tagline">
              {{ tool.tagline }}
            </p>

            <div class="tool-buttons">
              <BaseButton
                :to="routes.tool(tool.slug)"
                size="sm"
                variant="secondary"
              >
                View Details <span>→</span>
              </BaseButton>
              <BaseButton
                v-if="!tool.status"
                :href="tool.affiliateUrl ?? tool.website"
                target="_blank"
                variant="primary"
                size="sm"
                class="visit-button"
                v-track-click="{ toolName: tool.name, location: 'comparison_Overview' }"
              >
                Visit Website
                <BaseIcon
                  name="external-link"
                  :size="14"
                />
              </BaseButton>
            </div>
          </div>
        </div>
        <p class="tool-description">{{ tool.description }}</p>
      </div>
    </div>
  </LayoutSection>
</template>

<script setup lang="ts">
import type { ComparisonPage } from '~/types/comparison'
import type { Tool } from '~/types/tool'
import { routes } from '~/constants/routes'

defineProps<{
  comparison: ComparisonPage
  comparisonTools: Tool[]
}>()
</script>

<style scoped lang="scss">
.overview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-1-5);
}

.overview-card {
  padding: var(--space-1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-secondary-25) 0%, var(--color-primary-25) 100%);
}

.card-header {
  display: flex;
  gap: var(--space-1);
  margin-bottom: var(--space-1);
}

.tool-logo {
  width: 96px;
  height: 96px;
  object-fit: contain;
  border-radius: var(--radius-xl);
}

.tool-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-0-5);
  min-width: 0;
}

.tool-name {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
}

.tool-tagline {
  flex: 1 1 auto;
}

.tool-tagline,
.tool-description {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-compact);
}

.tool-buttons {
  display: flex;
  gap: var(--space-1);
}

@media (max-width: 1023px) {
  ::v-deep(.title) {
    font-size: var(--font-size-xl);
  }
}

@media (max-width: 992px) {
  .overview-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .tool-buttons {
    flex-direction: column;
    gap: var(--space-0-5);
  }
}
</style>
