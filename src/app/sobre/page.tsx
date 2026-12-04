import { Conversion, Intro } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Desenvolvemos software para resolver problemas concretos de vendas, gestão e operação.'
export const metadata = createMetadata('Sobre a Stein Technology', description, '/sobre')

export default function Page() {
  return <><PageEvents path="/sobre"/><Intro label="Sobre a Stein" title="Engenharia para problemas reais." text={description}/>
    <section className="shell inner-content"><div className="info-grid">
      <article className="info-card"><h2>História</h2><p>A Stein Technology apresentou seus serviços em uma primeira versão do site em 2026. Seu ecossistema hoje inclui projetos de gestão comercial, alimentação, atendimento e inteligência artificial.</p></article>
      <article className="info-card"><h2>Propósito</h2><p>Reduzir o trabalho manual, organizar informações e ajudar empresas a acompanhar sua operação.</p></article>
      <article className="info-card"><h2>Visão</h2><p>Integrar software, automação e IA às rotinas de negócio com escopo claro, controles de acesso e acompanhamento da implantação.</p></article>
    </div></section><Conversion/>
  </>
}
