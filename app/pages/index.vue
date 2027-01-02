<template>
  <BaseContainer>
    <HomeHero />

    <HomeAISearch />
    
    <HomeCategories />

    <HomeFeaturedTools />

    <HomeRecentlyAddedTools />

    <HomeAlternativesTools />

    <HomeComparisons />

    <LayoutSection
      title="Latest from the Blog"
      description="Guides to choosing software, testing it with your own work and deciding when an upgrade is worth paying for."
    >
      <BlogList :posts="posts" />
    </LayoutSection>
  </BaseContainer>
</template>

<script setup lang="ts">
import { homeSeo } from '~/seo'

const { getLatestBlogPosts } = useBlog()
const posts = getLatestBlogPosts(3)


useSeo({
  title: homeSeo.title,
  description: homeSeo.description,
  canonical: 'https://tooldb.org',
})
</script>
