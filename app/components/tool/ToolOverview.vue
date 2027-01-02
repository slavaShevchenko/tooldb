<template>
  <article class="overview">
    <h2 class="overview__title">{{ tool.name }} overview</h2>
    <div class="overview__body">
      <template v-for="(paragraph, index) in paragraphs" :key="index">
        <h3 v-if="paragraph.startsWith('## ')">{{ paragraph.slice(3) }}</h3>
        <p v-else>{{ paragraph }}</p>
      </template>
    </div>

    <slot />

    <div class="overview__check">
      <BaseIcon name="lightbulb" :size="22" color="var(--color-primary)" />
      <div>
        <h3>What to check</h3>
        <p>{{ tool.check }}</p>
      </div>
    </div>
    <ToolPricingDescription :description="tool.pricingDescription" />
    <div v-if="!tool.status" class="overview__button">
      <BaseButton
        :href="tool.affiliateUrl ?? tool.website"
        target="_blank"
        size="lg"
        width="full"
        v-track-click="{ toolName: tool.name, location: 'tool_bottom' }"
      >
        Visit Website
      </BaseButton>
    </div>

    <AlternativesFor :tool-slug="tool.slug" :tool-name="tool.name" />
    <CommonSources v-if="tool.content?.sources?.length" :sources="tool.content.sources" />
    <CommonSources v-if="guides.length" title="Related guides" :sources="guides" />
    <ToolTags v-if="tool.tags.length" :tags="tool.tags" />
  </article>
</template>

<script setup lang="ts">
import type { ToolDetails } from '~/types/tool'

const { tool } = defineProps<{ tool: ToolDetails }>()
const { getGuidesForTool } = useBlog()
const guides = computed(() => getGuidesForTool(tool.slug))
const paragraphs = computed(() =>
  tool.content?.overview.split(/\n\s*\n/).map(text => text.trim()).filter(Boolean) ?? [],
)
</script>

<style scoped lang="scss">
.overview {
  min-width: 0;

  &__title {
    font-size: var(--font-size-2xl);
    margin-bottom: var(--space-1);
  }

  &__body {
    max-width: var(--text-measure);
    overflow-wrap: anywhere;

    h3 {
      margin: var(--space-2) 0 var(--space-0-75);
      font-size: var(--font-size-xl);
    }

    p + p {
      margin-top: var(--space-1);
    }
  }

  &__check {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: start;
    gap: var(--space-0-75);
    padding: var(--space-1-25);
    margin-block: var(--space-2);
    background: var(--color-primary-10);
    border-radius: var(--radius-md);
    border-left: var(--space-0-25) solid var(--color-primary);

    h3 {
      font-size: var(--font-size-lg);
      margin-bottom: var(--space-0-5);
    }
  }

  &__button {
    max-width: 20rem;
    margin: var(--space-1-5) auto;
  }
}
</style>
