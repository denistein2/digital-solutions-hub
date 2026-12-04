import { Conversion, Intro } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Software, integração de sistemas e automação para melhorar vendas, atendimento e eficiência operacional.'
export const metadata = createMetadata('Soluções empresariais', description, '/solucoes')

const solutions = [
  ['Vendas e relacionamento', 'Estruture a entrada de leads, distribua responsabilidades e acompanhe o próximo passo de cada oportunidade.'],
  ['Operação e gestão', 'Mapeie o fluxo de vendas, estoque ou atendimento para identificar onde a equipe precisa de controle e visibilidade.'],
  ['Automação de processos', 'Defina regras e exceções para reduzir tarefas repetitivas e preservar a revisão humana quando necessário.'],
  ['Integração de sistemas', 'Alinhe o fluxo de dados entre ferramentas e combine responsabilidades, acessos e tratamento de falhas.'],
  ['Indicadores empresariais', 'Escolha informações que ajudem a decidir prioridades e acompanhar o efeito de mudanças na operação.'],
  ['Inteligência artificial', 'Avalie aplicações de IA a partir de uma tarefa concreta, com critérios de qualidade, segurança e revisão.'],
]

export default function Page() {
  return <><PageEvents path="/solucoes"/><Intro label="Soluções" title="Tecnologia para a sua operação." text={description}/>
    <section className="shell inner-content info-grid" aria-label="Áreas de atuação">{solutions.map(([title, text]) => <article className="info-card" key={title}><h2>{title}</h2><p>{text}</p></article>)}</section><Conversion/>
  </>
}
