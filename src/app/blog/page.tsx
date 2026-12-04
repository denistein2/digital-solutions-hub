import Link from 'next/link'
import { Intro } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { articles } from '@/lib/editorial'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Conteúdo sobre engenharia de software, automação e gestão empresarial.'
export const metadata = createMetadata('Blog', description, '/blog')

export default function Page() {
  return <><PageEvents path="/blog"/><Intro label="Blog" title="Tecnologia na prática." text={description}/>
    <section className="shell inner-content" aria-label="Artigos">{articles.length ? <div className="info-grid">{articles.map(article => <article className="info-card" key={article.slug}><h2><Link href={'/blog/' + article.slug}>{article.title}</Link></h2><p>{article.summary}</p></article>)}</div> : <p>Os primeiros artigos serão publicados aqui.</p>}</section>
  </>
}
