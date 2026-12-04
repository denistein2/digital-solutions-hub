import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Workflow, RefreshCw, Network, ChartNoAxesColumnIncreasing, Users } from 'lucide-react'
import { ButtonLink, Conversion, disciplines, Eyebrow, PipelineVisual, ProductCard } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { contactHref, problems, products, site, steps } from '@/lib/site'
import { metadata as createMetadata } from '@/lib/seo'

export const metadata = createMetadata('Stein Technology — Soluções para empresas', site.description, '/')

const problemIcons = [Workflow, RefreshCw, Network, ChartNoAxesColumnIncreasing, Users]

export default function Home() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url }
  return <>
    <PageEvents path="/"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}/>
    <section className="hero shell">
      <div className="hero-copy">
        <Eyebrow>Tecnologia para empresas</Eyebrow>
        <h1>Tecnologia que transforma <em>problemas reais</em> em resultados.</h1>
        <p>Desenvolvemos sistemas inteligentes para empresas que querem vender mais, reduzir custos e operar com eficiência.</p>
        <div className="actions"><ButtonLink href={contactHref('funnel-maker')}>Agendar demonstração</ButtonLink><ButtonLink href="/solucoes" variant="secondary">Conhecer nossas soluções</ButtonLink></div>
      </div>
      <PipelineVisual/>
    </section>
    <div className="discipline-strip"><div className="shell disciplines">{disciplines.map(({ name, icon: Icon }) => <div key={name}><Icon size={19}/><span>{name}</span></div>)}</div></div>
    <section className="section shell">
      <div className="section-head"><div><Eyebrow>Problemas que resolvemos</Eyebrow><h2>Onde sua operação perde tempo?</h2></div><p>Da primeira oportunidade comercial ao acompanhamento da operação, trabalhamos nos gargalos que dificultam o dia a dia da equipe.</p></div>
      <div className="problems">{problems.map(([name, text], index) => { const Icon = problemIcons[index]; return <article key={name}><Icon size={21}/><h3>{name}</h3><p>{text}</p></article> })}</div>
    </section>
    <section className="section section-alt"><div className="shell">
      <div className="section-head"><div><Eyebrow>Ecossistema Stein</Eyebrow><h2>Soluções para cada operação.</h2></div><Link className="card-link" href="/produtos">Ver portfólio <ArrowUpRight size={17}/></Link></div>
      <div className="spotlight"><div><Eyebrow>Inteligência comercial</Eyebrow><h3>Funnel Maker</h3><p>{products[0].summary}</p><ButtonLink variant="secondary" href="/produtos/funnel-maker">Explorar Funnel Maker</ButtonLink></div><div className="spotlight-flow" aria-label="Fluxo proposto de captação, qualificação e vendas"><span>Captação</span><ArrowRight size={18}/><span>Qualificação</span><ArrowRight size={18}/><span>Vendas</span></div><span className="status">{products[0].status}</span></div>
      <div className="product-grid">{products.slice(1).map(product => <ProductCard product={product} key={product.slug}/>)}</div>
    </div></section>
    <section className="section shell"><div className="section-head"><div><Eyebrow>Como trabalhamos</Eyebrow><h2>Do diagnóstico ao acompanhamento.</h2></div><p>Entendemos seu processo antes de propor tecnologia. A implantação parte do escopo definido em conjunto.</p></div>
      <ol className="steps">{steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
    </section>
    <Conversion/>
  </>
}
