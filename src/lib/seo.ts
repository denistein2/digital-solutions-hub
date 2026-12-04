import type { Metadata } from 'next'
import { site } from './site'

export function metadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title: path === '/' ? title : title + ' | Stein Technology', description, url: path, siteName: site.name, locale: 'pt_BR', type: 'website', images: ['/social.png'] },
  }
}
