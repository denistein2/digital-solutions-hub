'use client'

import Link from 'next/link'
import { Menu } from 'lucide-react'
import { useRef } from 'react'
import { nav } from '@/lib/site'

export function MobileNav() {
  const details = useRef<HTMLDetailsElement>(null)
  return <details className="mobile-menu" ref={details} onKeyDown={event => {
    if (event.key === 'Escape' && details.current?.open) {
      details.current.open = false
      details.current.querySelector('summary')?.focus()
    }
  }}>
    <summary aria-label="Menu"><Menu size={22}/></summary>
    <nav aria-label="Principal para celular">{[...nav, { href: '/contato', label: 'Contato' }].map(item =>
      <Link key={item.href} href={item.href} onClick={() => { if (details.current) details.current.open = false }}>{item.label}</Link>
    )}</nav>
  </details>
}
