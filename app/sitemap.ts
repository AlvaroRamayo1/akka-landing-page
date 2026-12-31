import type { MetadataRoute } from "next"
import { NOTAS, SERVICIOS, URL_SITIO } from "@/lib/contenido"

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ["", "/notas", ...SERVICIOS.map((s) => `/${s.slug}`), ...NOTAS.map((n) => `/notas/${n.slug}`)]
  return rutas.map((r) => ({ url: `${URL_SITIO}${r}` }))
}
