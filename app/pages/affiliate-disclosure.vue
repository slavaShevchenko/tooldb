<template>
  <BaseContainer>
    <LayoutSection
      heading-tag="h1"
      title="Affiliate Disclosure"
      description="How ToolDB handles affiliate relationships and visitor ratings."
    >
      <div class="disclosure-page">
        <section>
          <h2>Affiliate links</h2>
          <p>
            Some links to product websites are affiliate links.
            If you purchase through an affiliate link, ToolDB may earn a
            commission at no additional cost to you.
          </p>
        </section>

        <section>
          <h2>Visitor ratings</h2>
          <p>
            The star widget on product pages shows votes from ToolDB visitors.
            A vote does not verify that the visitor bought or used the product.
            Check how many people voted before you rely on an average.
          </p>
        </section>

        <section>
          <h2>Other material relationships</h2>
          <p>
            Vendors can pay for a listing or a link in an article. A paid
            placement does not count as a vote in the product rating.
          </p>
        </section>

        <section>
          <h2>Questions</h2>
          <p>
            If you have questions about affiliate relationships or our
            editorial standards, please visit our
            <NuxtLink to="/contact">
              contact page
            </NuxtLink>.
          </p>
        </section>

        <p class="disclosure-page__updated">
          Last updated: January 1, 2027
        </p>
      </div>
    </LayoutSection>
  </BaseContainer>
</template>

<script setup lang="ts">
definePageMeta({
  breadcrumb: 'Affiliate Disclosure',
})

useBreadcrumbJsonLd([
  { name: 'Home', url: '/' },
  { name: 'Affiliate Disclosure', url: '/affiliate-disclosure' },
])

useSeo({
  title: 'Affiliate Disclosure - ToolDB',
  description: 'Learn how ToolDB handles affiliate links and how they relate to our visitor ratings.',
  canonical: 'https://tooldb.org/affiliate-disclosure',
})
</script>

<style scoped lang="scss">
.container {
  padding-top: var(--space-2);
}

.disclosure-page {
  padding-top: var(--space-2);
}

section {
  margin-bottom: var(--space-3);
}

h2 {
  margin-bottom: var(--space-0-5);

  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
}

p {
  margin: 0;

  line-height: var(--line-height-body);
}

p + p {
  margin-top: var(--space-1);
}

a {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

.disclosure-page__updated {
  font-size: var(--font-size-sm);
}
</style>