<template>
  <BaseContainer>
    <LayoutSection
      heading-tag="h1"
      title="Software alternatives"
      description="Start with the product you use today. Compare possible replacements and check what you would need to move."
    >
      <template #action>
        <AlternativeStats />
      </template>

      <AlternativesTable
        :alternatives="paginatedAlternatives"
      />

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

import AlternativeStats from '~/components/alternatives/AlternativeStats.vue'
import { alternatives } from '~/data/alternatives'
import { alternativesSeo } from '~/seo'
import { PAGINATION } from '~/constants/pagination'
import { routes } from '~/constants/routes'

const sortedAlternatives = [...alternatives].sort((a, b) => Number(b.id) - Number(a.id))

const {
  items: paginatedAlternatives,
  currentPage,
  totalPages
} = usePagination(sortedAlternatives, PAGINATION.alternatives)

const dynamicMetaDescription = useDynamicSeoDescription(paginatedAlternatives, {
  prefix: 'Explore alternatives to ',
  suffix: '. Compare what changes when you switch.',
  key: 'name'
})

const canonical = computed(() => {
  const baseUrl = `https://tooldb.org${routes.alternatives()}`
  return currentPage.value > 1
    ? `${baseUrl}?page=${currentPage.value}`
    : baseUrl
})

useBreadcrumbJsonLd([
  { name: 'Home', url: routes.home() },
  { name: 'Alternatives', url: routes.alternatives() }
])

useItemListJsonLd(
  paginatedAlternatives.value.map((alt, i) => ({
    name: `${alt.name} Alternatives`,
    url: `/alternatives/${alt.slug}`,
    position: (currentPage.value - 1) * PAGINATION.alternatives + i + 1
  })),
  'Software Alternatives'
)

useAuthorJsonLd()

useSeo({
  title: alternativesSeo.title,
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