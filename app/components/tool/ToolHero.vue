<template>
  <section class="hero">
    <div class="hero__layout">
      <div class="hero__content">
        <ToolHeroInfo :tool="tool" />

        <ToolOverview :tool="tool">
          <div class="hero__features-mobile">
            <ToolFeatures :tool="tool" />
          </div>
        </ToolOverview>

        <div class="tooldb__grid">
          <div class="tooldb__grid-left">
            <CommonAuthorBox />
          </div>
          <div class="tooldb__grid-right">
            <ToolAffiliateNotice />
          </div>
        </div>
      </div>

      <aside class="hero__sidebar hero__sidebar-wide">
        <ToolFeatures :tool="tool" />

        <HomeTrendingTools
          v-if="related.tools.length"
          title="Related Tools"
          :link="routes.category(related.category.slug)"
          :tools="related.tools"
        />
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import { routes } from '~/constants/routes'

import type { ToolDetails } from '~/types/tool'

interface Props {
  tool: ToolDetails
}

const props = defineProps<Props>()

const { getRelatedToolsData } = useTools()

const related = computed(() =>
  getRelatedToolsData(props.tool),
)

useAuthorJsonLd()
</script>

<style scoped lang="scss">
.hero {
  padding-top: var(--space-2);

  &__layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 22rem;
    gap: var(--space-3);
    align-items: start;
  }

  &__content, &__sidebar {
    min-width: 0;
  }

  &__features-mobile {
    display: none;
  }

  &__content > :deep(.tool-info) {
    margin-bottom: var(--space-1-5);
  }

  &__content > :deep(.tool-platforms) {
    padding-top: 0;
    margin-bottom: var(--space-1-5);
  }

  .tooldb__grid {
    margin-block: var(--space-2);
  }

  @media (max-width: 1199px) {
    &__layout {
      display: block;
    }

    &__features-mobile {
      display: block;
      margin-top: var(--space-2);
    }

    &__sidebar-wide > :deep(.section) {
      display: none;
    }
  }
}
</style>
