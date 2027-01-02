<template>
  <BaseContainer>
    <LayoutSection
      heading-tag="h1"
      title="Terms of Service"
      description="The rules for accessing and using ToolDB."
    >
      <div class="terms-page">
        <section>
          <h2>Overview</h2>
          <p>
            These Terms of Service govern your access to and use of ToolDB.
            By using the website, you agree to these terms. If you do not
            agree, please do not use ToolDB.
          </p>
        </section>

        <section>
          <h2>Use of ToolDB</h2>
          <p>
            ToolDB provides information about digital tools for discovery,
            comparison and research. You may use the website for lawful,
            personal or business evaluation purposes.
          </p>
        </section>

        <section>
          <h2>Information accuracy</h2>
          <p>
            We aim to keep tool information useful and current, but listings,
            pricing, ratings, descriptions and availability may change. ToolDB
            does not guarantee that all information is complete, accurate or
            suitable for your specific needs. You should verify important
            information directly with the relevant provider before making
            purchasing or business decisions.
          </p>
        </section>

        <section>
          <h2>Affiliate Links and Third-Party Websites</h2>
          <p>
            ToolDB may link to third-party websites, products or services.
            Some links may be affiliate links, through which ToolDB may
            earn a commission if you make a qualifying purchase, at no
            additional cost to you unless otherwise disclosed.
          </p>
          <p>
            We are not responsible for third-party content, policies,
            pricing, availability, products or actions. Your interactions
            with third-party providers are governed by their own terms
            and policies.
          </p>
          <p>
            For more information, see our
            <NuxtLink :to="routes.affiliateDisclosure()">
              Affiliate Disclosure
            </NuxtLink>.
          </p>
        </section>

        <section>
          <h2>Intellectual Property</h2>
          <p>
            ToolDB's design, text, structure and original content are owned
            by ToolDB or its licensors. You may not copy, reproduce, scrape,
            redistribute or commercially reuse substantial parts of the
            website without permission, except where permitted by applicable
            law.
          </p>
        </section>

        <section>
          <h2>Acceptable Use</h2>
          <p>
            You agree not to misuse ToolDB, interfere with the website,
            attempt unauthorized access, introduce malware, scrape at abusive
            scale, submit fraudulent or misleading information, infringe
            third-party rights, or use the website in a way that violates
            applicable law or harms other users.
          </p>
        </section>

        <section>
          <h2>No Professional Advice</h2>
          <p>
            ToolDB is provided for general informational purposes only.
            It does not provide legal, financial, technical, security or
            procurement advice. You are responsible for evaluating tools
            before relying on or purchasing them.
          </p>
        </section>

        <section>
          <h2>Disclaimer of Warranties</h2>
          <p>
            ToolDB is provided on an "as is" and "as available" basis.
            To the extent allowed by law, we disclaim warranties of
            merchantability, fitness for a particular purpose and
            non-infringement.
          </p>
        </section>

        <section>
          <h2>Limitation of Liability</h2>
          <p>
            To the extent allowed by law, ToolDB will not be liable for
            indirect, incidental, consequential, special or punitive damages,
            or for lost profits, data, goodwill or business opportunities
            arising from your use of the website.
          </p>
          <p>
            Nothing in these terms excludes or limits liability where
            such exclusion or limitation is prohibited by applicable law.
          </p>
        </section>

        <section>
          <h2>Privacy</h2>
          <p>
            Our collection and use of personal information are described
            in our
            <NuxtLink :to="routes.privacyPolicy()">
              Privacy Policy
            </NuxtLink>.
            By using ToolDB, you acknowledge that you have had the
            opportunity to read that policy.
          </p>
        </section>

        <section>
          <h2>Changes to These Terms</h2>
          <p>
            We may update these terms as ToolDB evolves. When we make
            material changes, we will update the date below. Changes
            apply from the date they are published, subject to any
            requirements imposed by applicable law.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            If you have questions about these Terms of Service or other
            matters, please visit our
            <NuxtLink :to="routes.contact()">
              contact page
            </NuxtLink>.
          </p>
        </section>

        <p class="terms-page__updated">
          Last updated: December 8, 2026
        </p>
      </div>
    </LayoutSection>
  </BaseContainer>
</template>

<script setup lang="ts">
import { routes } from '~/constants/routes'
import { appSeo, termsSeo } from '~/seo'

definePageMeta({
  breadcrumb: 'Terms of Service',
})

useBreadcrumbJsonLd([
  { name: 'Home', url: '/' },
  { name: 'Terms of Service', url: '/terms-of-service' },
])

useSeo({
  title: termsSeo.title,
  description: termsSeo.description,
  canonical: `${appSeo.siteUrl}${routes.termsOfService()}`,
})
</script>

<style scoped lang="scss">
.container {
  padding-top: var(--space-2);
}

.terms-page {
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

.terms-page__updated {
  font-size: var(--font-size-sm);
}
</style>