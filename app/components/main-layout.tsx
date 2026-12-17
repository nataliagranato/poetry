import { Navbar } from './nav'
import { Footer } from './footer'
import { CopyGuard } from './copy-guard'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopyGuard>
      <Navbar />
      {children}
      <Footer />
      <Analytics />
      <SpeedInsights />
    </CopyGuard>
  )
}