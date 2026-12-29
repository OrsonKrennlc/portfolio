import '@fontsource-variable/manrope'
import '@fontsource/unbounded/latin-900.css'
import './style.css'

export const metadata = {
  title: 'Junyang Shen — Interaction Design',
  description: 'Selected digital products, objects and installations by Junyang Shen 沈俊阳.'
}

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>
}
