<template>
  <LayoutSection
    title="Recently Added Tools"
    description="These are the newest entries in the directory. Some have been around for years."
  >
    <ToolGrid :tools="recentlyAddedTools" />
  </LayoutSection>
</template>

<script setup lang="ts">
const { recentlyAddedTools } = useTools()
</script>
