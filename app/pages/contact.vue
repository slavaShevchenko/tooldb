<template>
  <BaseContainer>
    <LayoutSection
      heading-tag="h1"
      title="Contact Us"
      description="Report a correction, suggest a comparison or ask about a paid listing."
    >
      <div class="contact__content">
        <p class="contact__intro">
          For a correction, include the ToolDB page and a link to the current vendor documentation.
        </p>

        <div class="contact__email-box">
          <p class="contact__text">
            Email ToolDB<br>
            <a href="mailto:cata90210@gmail.com" class="contact__email-link">
              cata90210@gmail.com
            </a>
          </p>
        </div>

        <h2 class="contact__subtitle">Product submissions</h2>
        <p>
          For a paid listing, send the product name, website, pricing page and
          a short example of the problem it solves. Please mention any limits
          on availability by country or device.
        </p>

        <h2 class="contact__subtitle">Comparison requests</h2>
        <p>
          Tell us which tools you are considering and the task that makes the
          choice difficult. Leave out customer records and other private data.
        </p>
      </div>
    </LayoutSection>
  </BaseContainer>
</template>

<script setup lang="ts">
definePageMeta({
  breadcrumb: 'Contact',
})

useBreadcrumbJsonLd([
  { name: 'Home', url: '/' },
  { name: 'Contact', url: '/contact' },
])

useSeo({
  title: 'Contact Us - ToolDB',
  description: 'Contact ToolDB to report outdated information, share feedback, or ask a question about the catalog.',
  canonical: 'https://tooldb.org/contact',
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

.contact__content {
  max-width: 800px;
}

.contact__intro {
  line-height: var(--line-height-body);
  margin-bottom: var(--space-2);
}

.contact__email-box {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-2);
  margin: var(--space-2) 0;
  text-align: center;
}

.contact__text {
  color: var(--color-text-secondary);
  line-height: var(--line-height-body);
  margin: 0;
}

.contact__email-link {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-lg);
  text-decoration: none;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
    text-decoration: underline;
  }
}

.contact__subtitle {
  font-size: var(--font-size-xl);
  margin-top: var(--space-3);
  margin-bottom: var(--space-1-5);
  color: var(--color-text);
}
</style>