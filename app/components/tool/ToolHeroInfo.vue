<template>
  <div class="tool-info">
    <div class="tool-info__left">
      <div class="tool-info__logo-wrapper">
        <img
          :src="tool.logo"
          :alt="tool.name"
          class="tool-info__logo"
        >
      </div>

      <div class="tool-info__content">
        <div class="tool-info__header">
          <h1>{{ tool.name }}</h1>
          <span
            v-if="tool.status"
            class="tool-status"
            :class="statusStyles[tool.status].className"
          >
            <BaseIcon :name="statusStyles[tool.status].icon" :size="16" aria-hidden="true" />
            {{ tool.status }}
          </span>
        </div>

        <p class="tool-info__tagline">
          {{ tool.description }}
        </p>

        <h2 class="categories__title">Categories</h2>
        <BasePillGrid>
          <BasePill
            v-for="category in tool.categories"
            :key="category"
            :to="`/categories/${category}`"
          >
            {{ getCategoryName(category) }}
          </BasePill>
        </BasePillGrid>

        <ToolRating
          :slug="tool.slug"
          :name="tool.name"
        />
      </div>
    </div>
    <div class="tool-info__right">
      <BaseButton
        v-if="!tool.status"
        :href="tool.affiliateUrl ?? tool.website"
        target="_blank"
        size="lg"
        width="full"
        v-track-click="{ toolName: tool.name, location: 'tool_top' }"
      >
        Visit Website
      </BaseButton>

      <BaseShare />
    </div>
  </div>
  <ToolPlatforms v-if="tool.platforms?.length" :platforms="tool.platforms" />
  <ToolHighlights v-if="tool.highlights?.length" :items="tool.highlights" />
</template>

<script setup lang="ts">
import type { Tool } from '~/types/tool'
import type { LucideIcon } from '~/types/lucideIcons'

const { getCategoryBySlug } = useCategories()

defineProps<{
  tool: Tool
}>()

const statusStyles = {
  'Check availability': { icon: 'circle-question-mark', className: 'tool-status--uncertain' },
  Legacy: { icon: 'archive', className: 'tool-status--legacy' },
  Discontinued: { icon: 'circle-off', className: 'tool-status--discontinued' },
} satisfies Record<NonNullable<Tool['status']>, { icon: LucideIcon, className: string }>

const getCategoryName = (slug: string) => {
  const category = getCategoryBySlug(slug)
  return category?.name || slug
}
</script>

<style scoped lang="scss">
.tool-info {
  display: flex;
  gap: var(--space-2);
}
.tool-info__left {
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  gap: var(--space-2);
}
.tool-info__right {
  flex: 0 0 300px;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.tool-info__logo {
  width: 96px;
  min-width: 96px;
  border-radius: var(--radius-lg);
  object-fit: contain;
  flex-shrink: 0;
}

.tool-info__content {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.categories__title {
  margin-bottom: var(--space-0-5);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
}

.tool-info__header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-0-5);
  margin-bottom: var(--space-0-5);
}

.tool-status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-0-5);
  max-width: 100%;
  padding: var(--space-0-25) var(--space-0-75);
  border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
  border-radius: var(--radius-pill);
  background: color-mix(in srgb, var(--accent) 12%, var(--color-surface));
  color: color-mix(in srgb, var(--accent) 35%, var(--color-text));
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-compact);

  &--uncertain {
    --accent: var(--color-warning);
  }

  &--legacy {
    --accent: var(--color-primary);
  }

  &--discontinued {
    --accent: var(--color-danger);
  }

  :deep(.iconify) {
    flex-shrink: 0;
  }
}

.tool-info__tagline {
  margin-bottom: var(--space-1);
  color: var(--color-text-secondary);
  line-height: var(--line-height-body);
}

@media (max-width: 919px) {
  .tool-info {
    display: block;
  }
  .tool-info__right {
    margin-top: var(--space-2);
  }
}

@media (max-width: 723px) {
  .tool-info {
    flex-direction: column;
  }

  .tool-info__left {
    gap: var(--space-1);
  }

  .tool-info__logo {
    width: 72px;
    min-width: 72px;
    height: 72px;
  }

}
</style>
