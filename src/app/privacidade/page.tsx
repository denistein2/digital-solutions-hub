import { Intro } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Minuta da política de privacidade da Stein Technology para revisão jurídica.'
export const metadata = { ...createMetadata('Privacidade', description, '/privacidade'), robots: { index: false, follow: true } }

export default function Page() {
  return <><PageEvents path="/privacidade"/><Intro label="Privacidade" title="Política de privacidade." text="Minuta em revisão. A versão definitiva depende de aprovação jurídica e da confirmação do canal responsável pelos dados."/>
    <section className="shell inner-content"><div className="reading">
      <h2>Dados de contato</h2><p>Quando a captação estiver habilitada, solicitaremos nome, empresa, e-mail e solução de interesse para responder e avaliar a solicitação. Segmento, telefone e descrição são opcionais. Evite incluir dados sensíveis ou de terceiros.</p>
      <h2>Origem da solicitação</h2><p>Parâmetros de campanha podem acompanhar o formulário para identificar como a pessoa chegou ao site. A versão de revisão não carrega rastreadores externos.</p>
      <h2>Destinatários e retenção</h2><p>O fluxo previsto encaminha solicitações a um sistema comercial autorizado. A versão definitiva detalhará operador, base legal, retenção e condições de compartilhamento.</p>
      <h2>Direitos da pessoa titular</h2><p>A versão definitiva informará o canal para exercer direitos como acesso, correção e eliminação quando aplicáveis.</p>
    </div></section>
  </>
}
