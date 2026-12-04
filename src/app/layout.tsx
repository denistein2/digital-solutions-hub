import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './globals.css'
import { site } from '@/lib/site'
import { Header, Footer } from '@/components/ui'
import { ClickEvents } from '@/components/telemetry'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: '%s | Stein Technology' },
  description: site.description,
  robots: process.env.SITE_INDEXABLE === 'true' ? { index: true, follow: true } : { index: false, follow: true },
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <Header/><main id="conteudo">{children}</main><Footer/><ClickEvents/>
  </body></html>
}
