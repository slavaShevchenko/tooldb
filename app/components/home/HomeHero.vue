<template>
  <section class="hero">
    <div class="hero__layout">
      <div class="hero__content">
        <span class="hero__eyebrow">
          ToolDB software directory · {{ tools.length }} listings
        </span>

        <h1 class="hero__title">
          Compare software and find alternatives
        </h1>

        <p class="hero__description">
          Browse {{ availableToolCategories.length }} software categories to find project management apps, CRM systems,
          video editors and AI tools. See how each product works, what affects the cost
          and which features to try before you switch.
        </p>

        <p class="hero__example">
          Has your team outgrown Trello? Browse
          <NuxtLink :to="routes.alternative('trello')">Trello alternatives</NuxtLink>
          or <NuxtLink :to="routes.comparison('clickup-vs-asana-vs-trello-vs-jira')">compare ClickUp, Asana, Trello and Jira</NuxtLink>
          to see how each handles a missed deadline.
        </p>

        <HomeSearch />

        <p class="hero__hint">
          No product in mind? <a href="#ai-search">Describe your task to AI Search</a>.
        </p>

        <HomePopularSearches />
      </div>

      <aside class="hero__sidebar">
        <LazyHomeTrendingTools
          title="Explore the catalog"
          :tools="trendingTools"
        />
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import { routes } from '~/constants/routes'

const { tools, availableToolCategories, trendingTools } = useTools()
</script>

<style scoped lang="scss">
.hero {
  margin-bottom: var(--space-4);
  padding-top: var(--space-2);
}

.hero__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22rem;
  gap: var(--space-4);
  align-items: start;
}

.hero__content {
  max-width: 760px;
}

.hero__sidebar {
  min-height: 24rem;
}

.hero__eyebrow {
  display: inline-block;
  margin-bottom: var(--space-1);
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

.hero__title {
  margin-bottom: var(--space-1-5);
}

.hero__description {
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-1);
}

.hero__example {
  margin-bottom: var(--space-1-5);
}

.hero__hint {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.hero__content a {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: var(--space-0-25);
}

.hero__content a:hover {
  color: var(--color-primary-hover);
}

@media (max-width: 1023px) {
  .hero__layout {
    grid-template-columns: 1fr;
  }

  .hero__sidebar {
    min-height: auto;
  }
}

</style>
