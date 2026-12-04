import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Workflow, Utensils, Headset, Bot, PenLine, Layers3, PanelsTopLeft, Network, ShieldCheck, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { MobileNav } from './mobile-nav'
import { contactHref, nav, type Product } from '@/lib/site'

export function Mark() {
  return <span aria-hidden="true" className="brand-mark"><i/><i/><i/></span>
}

export function Brand() {
  return <Link className="brand" href="/" aria-label="Stein Technology, início"><Mark/><span>stein<span className="brand-accent">.</span><small>TECHNOLOGY</small></span></Link>
}

export function ButtonLink({ href, children, variant = 'primary', down = false }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'text'; down?: boolean }) {
  return <Link className={'button ' + variant} href={href} data-event="cta_click" data-context={href.split('?')[0]}>{children}{down ? <ArrowDown size={16}/> : <ArrowUpRight size={17}/>}</Link>
}

export function Header() {
  return <header className="site-header"><div className="shell header-inner">
    <Brand/>
    <nav aria-label="Principal" className="desktop-nav">{nav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    <ButtonLink href="/contato" variant="secondary">Fale com a Stein</ButtonLink>
    <MobileNav/>
  </div></header>
}

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner"><Brand/>
    <nav aria-label="Rodapé"><Link href="/produtos">Produtos</Link><Link href="/contato">Contato</Link><Link href="/privacidade">Privacidade</Link></nav>
    <span>Stein Technology</span>
  </div></footer>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span/>{children}</p>
}

export function Intro({ label, title, text, children }: { label: string; title: string; text: string; children?: ReactNode }) {
  return <div className="page-intro shell"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{text}</p>{children}</div>
}

const productIcons = { funnel: Workflow, food: Utensils, support: Headset, factory: Bot, content: PenLine }

export function ProductCard({ product }: { product: Product }) {
  const Icon = productIcons[product.icon]
  return <article className={'product-card ' + product.color}>
    <div className="card-top"><span className="product-icon"><Icon size={23}/></span><span className="status">{product.status}</span></div>
    <div><p className="category">{product.category}</p><h3>{product.name}</h3><p>{product.summary}</p></div>
    <Link className="card-link" href={'/produtos/' + product.slug}>Explorar {product.name}<ArrowRight size={17}/></Link>
  </article>
}

export const disciplines = [
  { name: 'Engenharia de software', icon: PanelsTopLeft },
  { name: 'Automação e IA', icon: Zap },
  { name: 'Integração de sistemas', icon: Network },
  { name: 'Segurança por design', icon: ShieldCheck },
]

export function Conversion() {
  return <section className="shell conversion"><div><Eyebrow>Vamos conversar</Eyebrow><h2>Qual problema podemos resolver na sua empresa?</h2></div><ButtonLink href={contactHref()}>Conversar sobre minha empresa</ButtonLink></section>
}

export function PipelineVisual() {
  const stages = [
    { label: 'Entrada', items: ['Solicitação de contato', 'Indicação comercial'] },
    { label: 'Qualificação', items: ['Diagnóstico inicial', 'Levantamento de necessidades'] },
    { label: 'Demonstração', items: ['Apresentação da solução'] },
  ]
  return <figure className="hero-art">
    <div className="art-grid"/>
    <div className="dashboard">
      <div className="dashboard-top"><span className="dash-dots"><i/><i/><i/></span><span>FLUXO COMERCIAL</span><span className="dash-light"/></div>
      <div className="dashboard-body">
        <div className="dash-heading"><span className="dash-icon"><Layers3 size={19}/></span><div><small>CAPTAÇÃO E VENDAS</small><strong>Pipeline de oportunidades</strong></div></div>
        <div className="stages">{stages.map(stage => <div className="stage" key={stage.label}><div className="stage-title"><i/>{stage.label}</div>{stage.items.map(item => <div className="stage-item" key={item}><span>{item}</span><i/><i/></div>)}</div>)}</div>
      </div>
    </div>
    <figcaption><span/> Fluxo ilustrativo · Dados fictícios</figcaption>
  </figure>
}
