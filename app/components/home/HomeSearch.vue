<template>
  <LayoutSection>
    <div
      ref="searchRef"
      class="search-wrapper"
    >
      <div
        class="search"
        @click="isOpen = true"
      >
        <BaseIcon
          name="search"
          :size="32"
        />

        <BaseInput
          v-model="search"
          placeholder="Search by name, e.g. Notion"
          aria-label="Search by product or category name"
          variant="transparent"
        />
      </div>

      <div
        v-if="isOpen && query.length >= 2"
        class="dropdown"
      >
        <template v-if="toolResults.length">
          <div class="section-title">
            Tools
          </div>

          <NuxtLink
            v-for="result in toolResults"
            :key="result.tool.id"
            :to="routes.tool(result.tool.slug)"
            class="item"
          >
            <img
              :src="result.tool.logo"
              :alt="result.tool.name"
              class="logo"
            >

            <div class="content">
              <div class="name">
                {{ result.tool.name }}
              </div>
            </div>

            <BaseIcon
              name="arrow-right"
              class="arrow"
            />
          </NuxtLink>
        </template>

        <template v-if="categoryResults.length">
          <div class="section-title">
            Categories
          </div>

          <NuxtLink
            v-for="result in categoryResults"
            :key="result.category.slug"
            :to="routes.category(result.category.slug)"
            class="item category-item"
          >
            <BaseIcon
              name="folder"
              :size="20"
              class="category-icon"
            />

            <div class="content">
              <div class="name">
                {{ result.category.name }}
              </div>
            </div>

            <BaseIcon
              name="arrow-right"
              class="arrow"
            />
          </NuxtLink>
        </template>

        <template v-if="blogResults.length">
          <div class="section-title">
            Blog
          </div>

          <NuxtLink
            v-for="result in blogResults"
            :key="result.post.id"
            :to="routes.blogPost(result.post.slug)"
            class="item"
          >
            <BaseIcon
              name="file-text"
              :size="20"
              class="blog-icon"
            />

            <div class="content">
              <div class="name">
                {{ result.post.title }}
              </div>
            </div>

            <BaseIcon
              name="arrow-right"
              class="arrow"
            />
          </NuxtLink>
        </template>

        <template v-if="comparisonResults.length">
          <div class="section-title">
            Comparisons
          </div>

          <NuxtLink
            v-for="result in comparisonResults"
            :key="result.comparison.id"
            :to="routes.comparison(result.comparison.slug)"
            class="item"
          >
            <BaseIcon
              name="scale"
              :size="20"
              class="comparison-icon"
            />

            <div class="content">
              <div class="name">
                {{ result.comparison.title }}
              </div>
            </div>

            <BaseIcon
              name="arrow-right"
              class="arrow"
            />
          </NuxtLink>
        </template>

        <template v-if="alternativeResults.length">
          <div class="section-title">
            Alternatives
          </div>

          <NuxtLink
            v-for="result in alternativeResults"
            :key="result.alternative.id"
            :to="routes.alternative(result.alternative.slug)"
            class="item"
          >
            <img
              :src="result.alternative.logo"
              :alt="result.alternative.name"
              class="logo"
            >

            <div class="content">
              <div class="name">
                {{ result.alternative.name }} Alternatives
              </div>
            </div>

            <BaseIcon
              name="arrow-right"
              class="arrow"
            />
          </NuxtLink>
        </template>

        <div
          v-if="!toolResults.length && !categoryResults.length && !blogResults.length && !comparisonResults.length && !alternativeResults.length"
          class="empty"
        >
          <BaseIcon
            name="search"
            :size="32"
            class="empty-icon"
          />

          <div class="empty-title">
            No results found
          </div>

          <div class="empty-description">
            Try part of a product or category name.
          </div>
        </div>
      </div>
    </div>
  </LayoutSection>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { onClickOutside, useDebounceFn } from '@vueuse/core'

import { routes } from '~/constants/routes'

const search = ref('')
const isOpen = ref(false)
const searchRef = ref<HTMLElement | null>(null)

const { query, results } = useToolSearch()

const toolResults = computed(() =>
  results.value.filter(result => result.type === 'tool'),
)

const categoryResults = computed(() =>
  results.value.filter(result => result.type === 'category'),
)

const blogResults = computed(() =>
  results.value.filter(result => result.type === 'blog'),
)

const comparisonResults = computed(() =>
  results.value.filter(result => result.type === 'comparison'),
)

const alternativeResults = computed(() =>
  results.value.filter(result => result.type === 'alternative'),
)

const debouncedSearch = useDebounceFn((value: string) => {
  query.value = value
}, 300)

watch(search, (value) => {
  isOpen.value = value.trim().length > 0
  debouncedSearch(value)
})

onClickOutside(searchRef, () => {
  isOpen.value = false
})
</script>

<style scoped lang="scss">
.section {
  margin-bottom: var(--space-1);
}
.search-wrapper {
  position: relative;
}

.search {
  display: flex;
  align-items: center;
  gap: var(--space-0-5);
  padding: var(--space-0-5);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.dropdown {
  position: absolute;
  top: calc(100% + var(--space-0-5));
  left: 0;
  right: 0;
  max-height: min(24rem, 60vh);
  overflow: hidden auto;
  overscroll-behavior: contain;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  z-index: 100;
}

.section-title {
  padding: var(--space-0-5) var(--space-1);
  background: var(--color-surface-secondary);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  text-transform: uppercase;
}

.item {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1);
  color: inherit;
  text-decoration: none;
  transition:
    background var(--transition-fast),
    color var(--transition-fast);
}

.item:hover {
  background: var(--color-surface-secondary);
}

.item:not(:last-child) {
  border-bottom: 1px solid var(--color-border);
}

.category-item {
  padding-block: var(--space-0-75);
}

.logo,
.category-icon,
.blog-icon,
.comparison-icon {
  width: var(--space-2-5);
  height: var(--space-2-5);
  flex-shrink: 0;
}

.logo {
  object-fit: contain;
}

.category-icon {
  color: var(--color-primary);
}

.blog-icon {
  color: var(--color-secondary);
}

.comparison-icon {
  color: var(--color-primary);
}

.content {
  flex: 1;
  min-width: 0;
}

.name {
  font-weight: var(--font-weight-semibold);
}

.arrow {
  flex-shrink: 0;
  color: var(--color-text-secondary);
  opacity: 0;
  transform: translateX(-4px);
  transition:
    opacity var(--transition-fast),
    transform var(--transition-fast);
}

.item:hover .arrow {
  opacity: 1;
  transform: translateX(0);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-2);
  text-align: center;
}

.empty-icon {
  margin-bottom: var(--space-0-75);
  color: var(--color-text-tertiary);
}

.empty-title {
  font-weight: var(--font-weight-semibold);
}

.empty-description {
  margin-top: var(--space-0-25);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}
</style>
