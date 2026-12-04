export const site = {
  name: 'Stein Technology',
  description: 'Engenharia de software, automação e sistemas inteligentes para empresas que querem vender mais e operar com eficiência.',
  url: process.env.SITE_URL || 'https://steintechnology.com.br',
  whatsapp: process.env.COMMERCIAL_WHATSAPP?.match(/^\d{10,15}$/)?.[0],
}

export const products = [
  {
    slug: 'funnel-maker', name: 'Funnel Maker', category: 'Inteligência comercial',
    status: 'Disponibilidade em validação', icon: 'funnel', color: 'blue', cta: 'Solicitar demonstração',
    summary: 'Organize a captação e o acompanhamento de oportunidades em um fluxo comercial.',
    intro: 'Uma proposta para reunir captação de leads, organização de oportunidades e acompanhamento de vendas. Na conversa de diagnóstico, avaliamos seu processo e o escopo disponível para demonstração.',
    points: [
      ['Captação', 'Mapear pontos de entrada e os dados necessários para qualificação.'],
      ['Acompanhamento', 'Definir responsáveis, etapas e próximo contato para cada oportunidade.'],
      ['Roadmap em avaliação', 'Pesquisa de NPS e inteligência sobre comportamento do consumidor.'],
    ],
  },
  {
    slug: 'erp-food-control', name: 'ERP Food Control', category: 'Gestão para alimentação',
    status: 'Em desenvolvimento', icon: 'food', color: 'green', cta: 'Conhecer a solução',
    summary: 'ERP operacional e PDV mobile-first para negócios de alimentação.',
    intro: 'Um ERP para rotinas de food service. O fluxo mínimo de venda e estorno no PDV tem evidência em teste controlado. A adoção dos demais módulos depende de validação de cada operação.',
    points: [
      ['Vendas', 'Fluxo controlado de venda simples por Pix, histórico e estorno.'],
      ['Estoque', 'O ensaio de venda documentado contempla estoque de balcão.'],
      ['Escopo em validação', 'Produção, encomendas e gestão financeira devem ser avaliadas conforme a operação.'],
    ],
  },
  {
    slug: 'service-desk', name: 'Stein Service Desk', category: 'Atendimento e suporte',
    status: 'MVP de laboratório', icon: 'support', color: 'violet', cta: 'Conhecer o projeto',
    summary: 'Estruture chamados, triagem e registros de atendimento em um fluxo de suporte.',
    intro: 'O MVP permite acompanhar um chamado da triagem ao registro de atendimento e à revisão do encerramento em um cenário de laboratório.',
    points: [
      ['Triagem', 'Organização de chamados com apoio do fluxo IRO.'],
      ['Registro', 'Sessão simulada com AutoLog para documentar o atendimento.'],
      ['Revisão', 'Gate de qualidade para revisar evidências antes do encerramento.'],
    ],
  },
  {
    slug: 'agent-factory', name: 'Stein Agent Factory', category: 'Agentes de IA',
    status: 'Projeto em desenvolvimento', icon: 'factory', color: 'violet', cta: 'Conhecer o projeto',
    summary: 'Ecossistema de engenharia para especificar e orquestrar agentes de inteligência artificial.',
    intro: 'O projeto reúne especificações, ferramentas e governança para execução rastreável de missões por agentes. A referência disponível exercita um circuito sintético.',
    points: [['Engenharia de agentes', 'Especificação, execução, verificação e handoff com trilha de evidência.']],
  },
  {
    slug: 'agent-content', name: 'Agent Content', category: 'Inteligência editorial',
    status: 'Projeto experimental', icon: 'content', color: 'green', cta: 'Conhecer o projeto',
    summary: 'Pesquisa de fluxos de inteligência editorial, conteúdo e automação de marketing.',
    intro: 'O projeto reúne propostas editoriais e skills para pesquisa e produção. A oferta comercial segue em avaliação.',
    points: [['Pesquisa editorial', 'Exploração de fluxos de pauta, pesquisa e produção assistida.']],
  },
] as const

export type Product = typeof products[number]
export const nav = [
  { href: '/solucoes', label: 'Soluções' },
  { href: '/produtos', label: 'Produtos' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/blog', label: 'Blog' },
]
export const contactHref = (slug?: string) => '/contato' + (slug ? '?solucao=' + slug : '')
export const problems = [
  ['Oportunidades esquecidas', 'Organize os contatos, etapas e retornos para saber qual é a próxima ação.'],
  ['Trabalho manual repetitivo', 'Automatize tarefas com regras claras, como repassar dados e avisar responsáveis.'],
  ['Dados espalhados', 'Conecte sistemas e reduza o retrabalho de manter informações em vários lugares.'],
  ['Pouca visibilidade da operação', 'Defina quais indicadores acompanhar para antecipar gargalos e decidir prioridades.'],
  ['Vendas difíceis de acompanhar', 'Dê à equipe uma visão dos clientes, do histórico e das oportunidades em aberto.'],
]
export const steps = ['Diagnóstico', 'Identificação de oportunidades', 'Demonstração da solução', 'Implantação, quando aplicável', 'Acompanhamento dos resultados']
