import type { MaybeRefOrGetter } from 'vue'
import type { PageSeoOptions } from '~/types'

/** Herkese açık sayfaların başlık, açıklama ve Open Graph etiketlerini tek yerden üretir. */
export function usePageSeo(
  title: MaybeRefOrGetter<string>,
  description: MaybeRefOrGetter<string>,
  options: PageSeoOptions = {},
): void {
  useSeoMeta({
    title: () => toValue(title),
    description: () => toValue(description),
    ogTitle: () => toValue(title),
    ogDescription: () => toValue(description),
    ogImage: () => toValue(options.image),
    robots: options.noindex ? 'noindex, follow' : undefined,
  })
}
