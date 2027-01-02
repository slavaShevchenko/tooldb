import type { ComputedRef, Ref } from 'vue'

import { appSeo } from '~/seo'

type MaybeRef<T> = T | Ref<T> | ComputedRef<T>

interface SeoOptions {
  title: MaybeRef<string>
  description: MaybeRef<string>
  image?: MaybeRef<string>
  robots?: MaybeRef<string>
  canonical?: MaybeRef<string>
  type?: MaybeRef<string>

  appendPageNumber?: boolean
}

export const useSeo = ({
  title,
  description,
  image = appSeo.defaultImage,
  robots = 'index, follow',
  canonical,
  type = 'website',
  appendPageNumber = false,
}: SeoOptions) => {
  const route = useRoute()
  const config = useRuntimeConfig()

  const page = computed(() => Number(route.query.page ?? 1))

  const seoTitle = computed(() => {
    const value = unref(title)

    if (!appendPageNumber || page.value <= 1) {
      return value
    }

    const separator = appSeo.titleSeparator

    if (!value.includes(separator)) {
      return `${value} (Page ${page.value})`
    }

    const [main, site] = value.split(separator)

    return `${main} (Page ${page.value})${separator}${site}`
  })

  const canonicalUrl = computed(() =>
    unref(canonical) || `${config.public.siteUrl}${route.path}`,
  )

  const seoDescription = computed(() => unref(description))
  const socialImage = computed(() => new URL(unref(image), config.public.siteUrl).href)

  useSeoMeta({
    title: () => seoTitle.value,
    description: () => seoDescription.value,
    ogTitle: () => seoTitle.value,
    ogDescription: () => seoDescription.value,
    ogSiteName: appSeo.siteName,
    ogImage: () => socialImage.value,
    ogUrl: () => canonicalUrl.value,
    ogType: () => unref(type),
    twitterCard: 'summary_large_image',
    twitterTitle: () => seoTitle.value,
    twitterDescription: () => seoDescription.value,
    twitterImage: () => socialImage.value,
    robots: () => unref(robots),
  })

  useHead({
    link: [
      {
        rel: 'canonical',
        href: () => canonicalUrl.value,
      },
    ],
  })
}