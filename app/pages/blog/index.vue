<template>
  <BaseContainer>
    <LayoutSection
      heading-tag="h1"
      title="Blog"
      description="Bring a real project to your next software trial. These guides suggest what to test, what to ask and where costs can creep in."
    >
      <BlogList :posts="paginatedPosts" />

      <CommonPagination
        :current-page="currentPage"
        :total-pages="totalPages"
      />
    </LayoutSection>
  </BaseContainer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { routes } from '~/constants/routes'
import { blogSeo } from '~/seo'
import { PAGINATION } from '~/constants/pagination'

const { getBlogPosts } = useBlog()
const allPosts = getBlogPosts()

const {
  items: paginatedPosts,
  currentPage,
  totalPages,
} = usePagination(allPosts, PAGINATION.blog)

const dynamicMetaDescription = useDynamicSeoDescription(paginatedPosts, {
  prefix: 'Software guides including ',
  limit: 2,
  suffix: '.'
})

const canonical = computed(() => {
  const baseUrl = `https://tooldb.org${routes.blog()}`
  return currentPage.value > 1
    ? `${baseUrl}?page=${currentPage.value}`
    : baseUrl
})

useBreadcrumbJsonLd([
  { name: 'Home', url: routes.home() },
  { name: 'Blog', url: routes.blog() }
])

useItemListJsonLd(
  paginatedPosts.value.map((post, index) => ({
    name: post.title,
    url: routes.blogPost(post.slug),
    position: (currentPage.value - 1) * PAGINATION.blog + index + 1
  })),
  'ToolDB Blog'
)

useSeo({
  title: blogSeo.title,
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
  flex: 0 0 75%;
}

@media (max-width: 991px) {
  .section:deep() .header {
    display: block;
  }
}
</style>