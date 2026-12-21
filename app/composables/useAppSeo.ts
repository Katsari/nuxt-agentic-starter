export interface AppSeoInput {
  title: string
  description: string
  ogEyebrow?: string
  ogTitle?: string
  ogDescription?: string
  noIndex?: boolean
}

/**
 * Set page meta tags and register a Takumi OpenGraph card when the page is indexable.
 *
 * Skips OG image generation when `noIndex` is true to avoid building unused assets.
 */
export function useAppSeo(input: AppSeoInput) {
  useSeoMeta({
    title: input.title,
    description: input.description,
    ogTitle: input.ogTitle ?? input.title,
    ogDescription: input.ogDescription ?? input.description,
    twitterTitle: input.ogTitle ?? input.title,
    twitterDescription: input.ogDescription ?? input.description,
    twitterCard: 'summary_large_image',
    robots: input.noIndex ? 'noindex, nofollow' : undefined,
  })

  if (!input.noIndex) {
    defineOgImage('Default', {
      eyebrow: input.ogEyebrow ?? 'Nuxt Agentic Starter',
      title: input.ogTitle ?? input.title,
      description: input.ogDescription ?? input.description,
    })
  }
}
