<template>
  <section class="references">
    <h2 class="references__title">{{ title ?? 'Sources' }}</h2>
    <ul class="references__list">
      <li v-for="source in sources" :key="source.url">
        <NuxtLink class="reference" :to="source.url">
          <span class="reference__icon">
            <BaseIcon :name="source.url.startsWith('/') ? 'book-open' : 'file-text'" :size="19" />
          </span>
          <span class="reference__copy">
            <span class="reference__label">{{ source.label }}</span>
            <span class="reference__domain">{{ displayHost(source.url) }}</span>
          </span>
          <BaseIcon
            class="reference__arrow"
            :name="source.url.startsWith('/') ? 'arrow-right' : 'arrow-up-right'"
            :size="18"
          />
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  sources: { label: string, url: string }[]
}>()

const displayHost = (url: string) =>
  url.startsWith('/') ? 'ToolDB guide' : new URL(url).hostname.replace(/^www\./, '')
</script>

<style scoped lang="scss">
.references {
  margin-block: var(--space-2-5);
  padding-top: var(--space-1-5);
  border-top: 1px solid var(--color-border);

  &__title {
    margin-bottom: var(--space-1);
    font-size: var(--font-size-xl);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
    gap: var(--space-0-75);
    padding: 0;
  }
}

.reference {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  height: 100%;
  gap: var(--space-0-75);
  padding: var(--space-1);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);

  &:hover, &:focus-visible {
    border-color: var(--color-primary-75);
    box-shadow: var(--shadow-sm);
  }

  &__icon {
    display: grid;
    place-items: center;
    width: var(--space-2-5);
    height: var(--space-2-5);
    background: var(--color-primary-10);
    color: var(--color-primary);
    border-radius: var(--radius-md);
  }

  &__copy {
    display: grid;
    gap: var(--space-0-25);
    line-height: var(--line-height-compact);
    overflow-wrap: anywhere;
  }

  &__label {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
  }

  &__domain {
    color: var(--color-text-secondary);
    font-size: var(--font-size-xs);
  }

  &__arrow {
    color: var(--color-primary);
  }
}
</style>
