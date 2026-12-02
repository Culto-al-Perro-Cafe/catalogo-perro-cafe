/**
 * Permanent redirects from the old Shopify site (www.perro.cafe) to their replacements here.
 * Source: docs/migration/perro-cafe-migration-status.md. next.config.ts serves them as 308s.
 */
export const legacyRedirects: { source: string; destination: string }[] = [
  // Sample kit (two duplicate Shopify products) → kit landing.
  { source: "/products/caja-catadora-del-perro", destination: "/kit" },
  { source: "/products/caja-de-muestras-de-cafe-empieza-aqui", destination: "/kit" },

  // Retail coffees → their ficha técnica; the rest of the collection → Menudeo (sold on Mercado Libre).
  { source: "/products/cafe-tostado-veracruz-honey-natural", destination: "/fichas/natural-honey-veracruz" },
  { source: "/products/cafe-tostado-veracruz", destination: "/fichas/lavado-veracruz" },
  { source: "/products/cafe-tostado-chiapas-americana", destination: "/fichas/lavado-chiapas" },
  { source: "/products/cafe-tostado-veracruz-san-felipe-tradicional", destination: "/menudeo" },
  { source: "/collections/nuestro-cafe", destination: "/menudeo" },

  // B2B landings built as products → catalog lines.
  { source: "/products/proveedor-de-cafe-para-restaurantes", destination: "/lineas/restaurante" },
  { source: "/products/cafe-para-oficinas", destination: "/lineas/oficina" },

  // About page.
  { source: "/pages/sobre-nosotros", destination: "/nosotros" },

  // Payment methods page.
  { source: "/pages/metodos-de-pago", destination: "/metodos-de-pago" },

  // Wholesale and contact pages → B2B wholesale price list and sales form.
  { source: "/pages/mayoreo", destination: "/mayoreo" },
  { source: "/pages/contact", destination: "/ventas" },

  // Old /menu page and /blog (singular) → current pages.
  // Both /menu and /menu/ so a trailing-slash hop never chains into a second redirect.
  { source: "/menu", destination: "/menudeo" },
  { source: "/menu/", destination: "/menudeo" },
  { source: "/blog", destination: "/blogs" },

  // Local SEO pages → Hermosillo blog post and menudeo.
  { source: "/pages/nuestros-clientes", destination: "/nosotros" },
  { source: "/pages/cafe-tostado-hermosillo", destination: "/blogs/tostadores/la-guia-de-cafe-de-especialidad-en-hermosillo-sonora" },
  { source: "/products/cafe-en-grano-tostado-fresco-en-hermosillo", destination: "/blogs/tostadores/la-guia-de-cafe-de-especialidad-en-hermosillo-sonora" },
  { source: "/pages/cafe-tostado-veracruz", destination: "/menudeo" },
  
  // Loyalty program (inactive) → menudeo.
  { source: "/pages/frecuentes", destination: "/menudeo" },

  // Mistyped link in circulation.
  { source: "/lineas/espress", destination: "/lineas/espresso" },
];
