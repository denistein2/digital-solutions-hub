import type { MetadataRoute } from 'next'
import { products, site } from '@/lib/site'
import { articles } from '@/lib/editorial'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/solucoes', '/produtos', '/sobre', '/contato', '/blog',
    ...products.map(product => '/produtos/' + product.slug),
    ...articles.map(article => '/blog/' + article.slug)]
  return paths.map(path => ({ url: new URL(path || '/', site.url).href }))
}
