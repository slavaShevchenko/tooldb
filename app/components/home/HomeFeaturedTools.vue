<template>
  <LayoutSection
    title="Featured Tools"
    description="Open a product to see what it does, how pricing works and which other tools cover similar tasks."
  >
    <ToolGrid :tools="featuredTools" />
  </LayoutSection>
</template>

<script setup lang="ts">
const { featuredTools } = useTools()
</script>