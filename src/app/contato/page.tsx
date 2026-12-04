import { Intro } from '@/components/ui'
import { ContactForm } from '@/components/contact-form'
import { PageEvents } from '@/components/telemetry'
import { configuredDelivery } from '@/lib/lead-delivery'
import { products, site } from '@/lib/site'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Converse com a Stein Technology sobre o seu processo e a solução mais adequada para sua empresa.'
export const metadata = createMetadata('Contato comercial', description, '/contato')

export default async function Page({ searchParams }: { searchParams: Promise<{ solucao?: string | string[] }> }) {
  const slug = (await searchParams).solucao
  const product = products.find(entry => entry.slug === slug)
  return <><PageEvents path="/contato"/><Intro label="Contato comercial" title="Vamos conversar sobre sua empresa." text={description}/>
    <section className="shell inner-content contact-grid">
      <ContactForm key={product?.slug} interest={product?.slug || ''} enabled={Boolean(configuredDelivery())}/>
      <aside className="info-card"><h2>Como funciona</h2><p>Após receber a solicitação, a equipe avalia o contexto e combina o próximo passo. Quando houver uma solução adequada, a conversa pode avançar para uma demonstração.</p>
        {site.whatsapp && <a className="card-link" href={'https://wa.me/' + site.whatsapp} data-event="whatsapp_click">Conversar pelo WhatsApp ↗</a>}
      </aside>
    </section>
  </>
}
