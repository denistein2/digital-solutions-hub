import { Intro, ProductCard } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { products } from '@/lib/site'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Conheça as iniciativas da Stein para gestão comercial, alimentação, suporte, agentes de IA e inteligência editorial.'
export const metadata = createMetadata('Ecossistema de produtos', description, '/produtos')

export default function Page() {
  return <><PageEvents path="/produtos"/><Intro label="Ecossistema Stein" title="Produtos e projetos." text={description}/>
    <section className="shell inner-content product-grid catalog" aria-label="Catálogo">{products.map(product => <ProductCard key={product.slug} product={product}/>)}</section>
  </>
}
