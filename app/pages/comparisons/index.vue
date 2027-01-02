<template>
  <BaseContainer>
    <LayoutSection
      heading-tag="h1"
      title="Comparisons"
      description="Compare how products handle the same job, what you gain with each option and where you might hit a limit."
    >
      <template #action>
        <ComparisonStats />
      </template>

      <ComparisonGrid :comparisons="paginatedComparisons" />

      <CommonPagination
        :current-page="currentPage"
        :total-pages="totalPages"
      />

      <div class="tooldb__grid">
        <div class="tooldb__grid-left">
          <CommonAuthorBox />
        </div>
        <div class="tooldb__grid-right">
          <ToolAffiliateNotice />
        </div>
      </div>
    </LayoutSection>
  </BaseContainer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { routes } from '~/constants/routes'
import { comparisonsSeo } from '~/seo'
import { PAGINATION } from '~/constants/pagination'

const { getComparisons } = useComparisons()
const allComparisons = getComparisons()

const {
  items: paginatedComparisons,
  currentPage,
  totalPages
} = usePagination(allComparisons, PAGINATION.comparisons)

const dynamicMetaDescription = useDynamicSeoDescription(paginatedComparisons, {
  prefix: 'Software comparisons including ',
  limit: 2,
  suffix: '.'
})

const canonical = computed(() => {
  const baseUrl = `https://tooldb.org${routes.comparisons()}`
  return currentPage.value > 1
    ? `${baseUrl}?page=${currentPage.value}`
    : baseUrl
})

useBreadcrumbJsonLd([
  { name: 'Home', url: routes.home() },
  { name: 'Comparisons', url: routes.comparisons() }
])

useSeo({
  title: comparisonsSeo.title,
  description: dynamicMetaDescription,
  canonical,
  appendPageNumber: true
})
</script>

<style scoped lang="scss">
.section {
  margin-top: var(--space-2);
}
.section:deep() .header {
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}
.section:deep() .content {
  flex: 1 1 auto;
}
.section:deep() .action {
  flex: 0 0 max-content;
}

.tooldb__grid {
  padding-top: var(--space-3);
}

@media (max-width: 1199px) {
  .section:deep() .header {
    display: block;
  }
  .section:deep() .content {
    margin-bottom: var(--space-2);
  }
}
</style>