'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { leadSchema } from '@/lib/lead-schema'
import { products } from '@/lib/site'
import { currentCampaign, track } from './telemetry'

export function ContactForm({ interest, enabled }: { interest: string; enabled: boolean }) {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const started = useRef(false)
  const processing = useRef(false)
  const campaign = useRef<Record<string, string>>({})
  useEffect(() => { campaign.current = currentCampaign() }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!enabled || processing.current) return
    const form = event.currentTarget
    const inputs = Object.fromEntries(new FormData(form))
    const result = leadSchema.safeParse({ ...inputs, campaign: campaign.current })
    if (!result.success) {
      const field = result.error.issues[0]?.path[0]
      setMessage(field === 'whatsapp' ? 'Informe um WhatsApp válido com DDD ou deixe o campo em branco.' : 'Revise os campos preenchidos e tente novamente.')
      return
    }

    processing.current = true
    setBusy(true)
    setMessage('')
    track('form_submit', result.data.interest)
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
        signal: AbortSignal.timeout(9000),
      })
      const data = await response.json()
      if (!response.ok || data.code !== 'received') {
        const message = response.status === 429 ? 'Limite temporário de solicitações. Tente novamente em um minuto.' :
          response.status === 503 ? 'O canal está indisponível no momento.' :
            'Não foi possível confirmar o recebimento. Tente novamente mais tarde.'
        setMessage(message)
        track('lead_creation_failed', result.data.interest)
        return
      }
      form.reset()
      setMessage('Solicitação recebida. A equipe comercial poderá retornar pelo contato informado.')
      track('lead_created', result.data.interest)
      if (result.data.interest === 'funnel-maker') track('demo_request', result.data.interest)
    } catch {
      setMessage('Não foi possível confirmar o recebimento. Tente novamente mais tarde.')
      track('lead_creation_failed', result.data.interest)
    } finally {
      processing.current = false
      setBusy(false)
    }
  }

  return <form className="form-panel" onSubmit={submit} onFocus={() => {
    if (!started.current && enabled) {
      started.current = true
      track('form_start', interest || 'contato')
    }
  }} aria-describedby="form-info">
    <h2>Conte sobre sua empresa</h2>
    <p id="form-info" className="form-copy">{enabled ? 'Preencha os campos obrigatórios para solicitar uma conversa.' : 'Captação indisponível neste preview. Os campos estão desativados.'}</p>
    <fieldset disabled={!enabled || busy}>
      <div className="fields">
        <label className="field">Nome (obrigatório)<input name="name" autoComplete="name" minLength={2} maxLength={100} required/></label>
        <label className="field">Empresa (obrigatório)<input name="company" autoComplete="organization" minLength={2} maxLength={120} required/></label>
        <label className="field">E-mail (obrigatório)<input name="email" type="email" autoComplete="email" maxLength={160} required/></label>
        <label className="field">WhatsApp<input name="whatsapp" type="tel" autoComplete="tel" maxLength={24}/></label>
        <label className="field">Segmento<input name="sector" maxLength={100}/></label>
        <label className="field">Solução de interesse (obrigatório)<select name="interest" required defaultValue={interest}><option value="" disabled>Selecione</option>{products.map(product => <option key={product.slug} value={product.slug}>{product.name}</option>)}<option value="outra">Outra solução</option></select></label>
        <label className="field wide">Como conheceu a Stein?<select name="source" defaultValue="site"><option value="site">Site da Stein</option><option value="indicacao">Indicação</option><option value="busca">Busca</option><option value="redes-sociais">Redes sociais</option><option value="outro">Outro</option></select></label>
        <label className="field wide">Principal dificuldade<textarea name="difficulty" maxLength={800} placeholder="Qual desafio você quer resolver?"/></label>
      </div>
      <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <p className="form-copy">Os dados serão usados para responder à solicitação. Leia a <Link href="/privacidade">política de privacidade</Link>.</p>
      <button type="submit" className="button primary">{busy ? 'Enviando…' : 'Enviar solicitação'}<ArrowUpRight size={17}/></button>
    </fieldset>
    <p className="form-message" role="status">{message}</p>
  </form>
}
