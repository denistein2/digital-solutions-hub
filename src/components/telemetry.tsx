'use client'

import { useEffect } from 'react'
import { campaignFromUrl } from '@/lib/campaign'

let campaign: Record<string, string> = {}

export function currentCampaign() {
  const current = campaignFromUrl(new URL(window.location.href))
  if (Object.keys(current).length) campaign = current
  return campaign
}

export type EventName =
  | 'page_view' | 'product_view' | 'cta_click' | 'form_start' | 'form_submit'
  | 'lead_created' | 'lead_creation_failed' | 'whatsapp_click' | 'demo_request'

export function track(name: EventName, context?: string) {
  window.dispatchEvent(new CustomEvent('stein:analytics', { detail: { name, context } }))
}

export function PageEvents({ path, product }: { path: string; product?: string }) {
  useEffect(() => {
    currentCampaign()
    track('page_view', path)
    if (product) track('product_view', product)
  }, [path, product])
  return null
}

export function ClickEvents() {
  useEffect(() => {
    const handle = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-event]') : null
      if (link) track(link.dataset.event as EventName, link.dataset.context)
    }
    document.addEventListener('click', handle)
    return () => document.removeEventListener('click', handle)
  }, [])
  return null
}
