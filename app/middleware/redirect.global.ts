export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.client) return

  const { public: { siteUrl } } = useRuntimeConfig()
  const canonical = new URL(siteUrl)
  const headers = useRequestHeaders(['host', 'x-forwarded-proto'])
  const host = headers.host?.toLowerCase().replace(/:(80|443)$/, '')
  const protocol = headers['x-forwarded-proto']?.split(',')[0]?.trim()
  const isAlias = host === `www.${canonical.hostname}`
  const isHttp = host === canonical.hostname && protocol === 'http'

  if (!isAlias && !isHttp) return

  return navigateTo(`${canonical.origin}${to.fullPath}`, {
    external: true,
    redirectCode: 301,
  })
})
