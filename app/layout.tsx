import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@next/third-parties/google"
import type { Metadata, Viewport } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { URL_SITIO } from "@/lib/contenido"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: "akka | Páginas web, landing pages y software para negocios",
  description:
    "Diseño de landing pages, sitios web, tiendas online y software a medida para comercios, profesionales y pymes en Argentina.",
  icons: { icon: "/icon.svg", apple: "/square.png" },
  openGraph: { type: "website", locale: "es_AR", siteName: "akka" },
}

export const viewport: Viewport = { colorScheme: "light", themeColor: "#2b3fd6" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        {process.env.NODE_ENV === "production" && <Analytics />}
        <GoogleAnalytics gaId="G-F7VHRW086B" />
      </body>
    </html>
  )
}
