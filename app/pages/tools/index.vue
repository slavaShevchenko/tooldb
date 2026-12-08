<!--
  Каталог /tools отключён: файл исключён из маршрутов через nuxt.config.ts -> ignore,
  поэтому /tools отдаёт 404. Страницы инструментов /tools/:slug работают как раньше.
  Код сохранён целиком, чтобы каталог можно было вернуть одной строкой в nuxt.config.ts.
-->
<template>
  <BaseContainer>
    <h1 class="tools__header">
      The Complete Directory of Digital Tools & SaaS (2026)
    </h1>

    <ToolCategoryFilter
      v-model="selectedCategory"
      :categories="availableToolCategories"
      :total-tools="tools.length"
    />

    <LayoutSection
      v-for="toolCategory in filteredToolCategories"
      :key="toolCategory.id"
      :title="toolCategory.name"
      :description="toolCategory.descriptionFull"
      :icon="toolCategory.icon"
    >
      <ToolGrid :tools="toolCategory.tools" />
    </LayoutSection>

    <div class="tooldb__grid">
      <div class="tooldb__grid-left">
        <CommonAuthorBox />
      </div>

      <div class="tooldb__grid-right">
        <ToolAffiliateNotice />
      </div>
    </div>
  </BaseContainer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { toolsSeo } from '~/seo'

const { tools, availableToolCategories, toolCategoriesWithTools } = useTools()

const selectedCategory = ref('')

const filteredToolCategories = computed(() => {
  if (!selectedCategory.value) {
    return toolCategoriesWithTools.value
  }

  return toolCategoriesWithTools.value.filter(
    category => category.slug === selectedCategory.value,
  )
})

useBreadcrumbJsonLd([
  { name: 'Home', url: '/' },
  { name: 'Tools', url: '/tools' },
])

useItemListJsonLd(
  toolCategoriesWithTools.value.map((category, index) => ({
    name: category.name,
    url: `/categories/${category.slug}`,
    position: index + 1,
  })),
  'Digital Tools Catalog',
)

useAuthorJsonLd()

useSeo({
  title: toolsSeo.title,
  description: toolsSeo.description,
  canonical: 'https://tooldb.org/tools',
})
</script>

<style lang="scss" scoped>
.tools__header {
  margin-top: var(--space-2);
  font-size: var(--font-size-3xl);
}

.section {
  margin-top: var(--space-2);
}

.section:deep() > .header {
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.section:deep() > .header .content .description {
  line-height: 1.8;
}

.tooldb__grid {
  margin-bottom: var(--space-2);
}

@media (max-width: 991px) {
  .tools__header {
    margin-top: var(--space-2);
    font-size: var(--font-size-2xl);
  }

  .section:deep() > .header {
    display: block;
  }
}
</style>