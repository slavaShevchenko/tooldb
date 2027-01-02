<template>
  <BaseContainer>
    <LayoutSection
      heading-tag="h1"
      title="About ToolDB"
      description="A software directory created by Slava Shevchenko."
    >
      <div class="about-page">
        <section>
          <h2>What you can do here</h2>
          <p>
            Start with a product you already use. Its page lists related tools.
            Comparisons put several options side by side, while the alternatives
            section focuses on what you might change by switching.
          </p>
        </section>

        <section>
          <h2>How to read a listing</h2>
          <p>
            ToolDB uses AI to help draft and edit product descriptions.
            Coverage varies by product. A listing alone does not mean someone
            at ToolDB has tested the software. Where a guide suggests a trial
            task, you can run it with your own files and team.
          </p>
          <p>
            Plans, regional availability and limits can change. Check the
            vendor’s current terms before moving data or buying a subscription.
          </p>
        </section>

        <section>
          <h2>How ToolDB earns money</h2>
          <p>
            ToolDB offers paid listings and link placements. Some links can
            also earn a commission. For details, see the
            <NuxtLink :to="routes.affiliateDisclosure()">
              affiliate disclosure page
            </NuxtLink>.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Found an error? Send the page URL and a link to the current product documentation through our
            <NuxtLink :to="routes.contact()">
              contact page
            </NuxtLink>.
          </p>
        </section>

        <section class="about-author">
          <h2>About the author</h2>
          <div class="about-author__card">
            <img
              src="/images/author/slava.webp"
              alt="Slava Shevchenko"
              class="about-author__avatar"
              width="100"
              height="100"
            >
            <div class="about-author__info">
              <h3 class="about-author__name">
                Slava Shevchenko
              </h3>
              <p class="about-author__role">
                Frontend Developer & Creator of ToolDB
              </p>
              <p class="about-author__bio">
                Slava is a frontend developer with more than ten years of experience building web applications. He created and maintains ToolDB.
              </p>
              <div class="about-author__links">
                <a
                  href="https://www.linkedin.com/in/slava-shevchenko90210/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/slavaShevchenko"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        <p class="about-page__updated">
          Last updated: January 1, 2027
        </p>
      </div>
    </LayoutSection>
  </BaseContainer>
</template>

<script setup lang="ts">
import { routes } from '~/constants/routes'
import { appSeo, aboutSeo } from '~/seo'

definePageMeta({
  breadcrumb: 'About',
})

useBreadcrumbJsonLd([
  { name: 'Home', url: '/' },
  { name: 'About', url: '/about' },
])

useSeo({
  title: aboutSeo.title,
  description: aboutSeo.description,
  canonical: `${appSeo.siteUrl}${routes.about()}`,
})

useAuthorJsonLd()
</script>

<style scoped lang="scss">
.container {
  padding-top: var(--space-2);
}

.about-page {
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
  margin: 0 0 var(--space-1);

  line-height: var(--line-height-body);
}

a {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

.about-page__updated {
  margin-top: var(--space-3);
  font-size: var(--font-size-sm);
}

.about-author__card {
  display: flex;
  gap: var(--space-1);
  padding: var(--space-1);
  background: var(--color-surface-secondary);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
}

.about-author__avatar {
  width: 100px;
  height: 100px;
  border-radius: var(--radius-lg);
  object-fit: cover;
  flex-shrink: 0;
}

.about-author__name {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-0-25);
}

.about-author__role {
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--space-1);
}

.about-author__bio {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-compact);
  margin-bottom: var(--space-1);
}

.about-author__links {
  display: flex;
  gap: var(--space-1);
}

.about-author__links a {
  font-size: var(--font-size-sm);
}

@media (max-width: 767px) {
  .about-author__card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .about-author__links {
    justify-content: center;
  }
}
</style>