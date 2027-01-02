<template>
  <section class="section">
    <header
      v-if="title || description || $slots.action"
      class="header"
    >
      <div class="content">
        <component
          :is="headingTag"
          v-if="title"
          class="title"
        >
          <span
            v-if="icon"
            class="icon"
          >
            <BaseIcon
              :name="icon"
              :size="28"
              color="var(--color-surface)"
            />
          </span>

          {{ title }}
        </component>

        <p
          v-for="paragraph in description?.split('\n\n').filter(Boolean)"
          :key="paragraph"
          class="description"
        >
          {{ paragraph }}
        </p>
      </div>

      <div
        v-if="$slots.action"
        class="action"
      >
        <slot name="action" />
      </div>
    </header>

    <slot />
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
  icon?: string
  headingTag?: 'h1' | 'h2'
}>(), {
  headingTag: 'h2',
})
</script>

<style scoped lang="scss">
.section {
  margin-bottom: var(--space-4);
}

.header {
  display: flex;
  gap: var(--space-1);
  justify-content: space-between;
  align-items: flex-start;

  margin-bottom: var(--space-1-5);
}

.content {
  min-width: 0;
}

.title {
  display: flex;
  align-items: center;
  gap: var(--space-0-75);

  margin-bottom: var(--space-0-5);
}

h2.title {
  font-size: var(--font-size-2xl);
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--space-2-5);
  height: var(--space-2-5);
  border-radius: var(--radius-md);
  background: linear-gradient(
    135deg,
    var(--color-secondary) 0%,
    var(--color-primary) 100%
  );
  flex-shrink: 0;
}

.description {
  max-width: var(--text-measure);
  margin-top: var(--space-1);
}

.action {
  flex: 0 0 auto;
}

@media (max-width: 639px) {
  .header {
    flex-direction: column;
  }
}
</style>
