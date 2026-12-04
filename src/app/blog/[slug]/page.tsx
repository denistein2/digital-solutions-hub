import { notFound } from 'next/navigation'
import { Intro } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { articles } from '@/lib/editorial'
import { metadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

async function getArticle(params: Props['params']) {
  const { slug } = await params
  const article = articles.find(entry => entry.slug === slug)
  if (!article) notFound()
  return article
}

export async function generateMetadata({ params }: Props) {
  const article = await getArticle(params)
  return metadata(article.title, article.summary, '/blog/' + article.slug)
}

export default async function Page({ params }: Props) {
  const article = await getArticle(params)
  return <><PageEvents path={'/blog/' + article.slug}/><Intro label="Blog" title={article.title} text={article.summary}/>
    <article className="shell inner-content"><div className="reading"><time dateTime={article.publishedAt}>{new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.publishedAt))}</time>{article.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></article>
  </>
}
