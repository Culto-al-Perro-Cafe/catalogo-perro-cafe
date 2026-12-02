import { beans, hasFicha } from "@/config/beans";
import { blogs } from "@/config/blogs";
import { productLines } from "@/config/lines";
import { siteConfig } from "@/config/site";
import { getAllArticles } from "@/lib/blog";
import { routes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI agents, built from the same data as the pages.
 * Unlisted pages (/mayoreo) are left out.
 */
export const dynamic = "force-static";

const link = (title: string, path: string, note?: string) => `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

export function GET() {
  const { business } = siteConfig;
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.seo.description}`,
    "",
    `Tostadores de café en ${business.address.locality}, ${business.address.region}. Vendemos café tostado al mayoreo para negocios (desde 5 kg, con factura) y por bolsa (250 g y 1 kg) en Mercado Libre, Amazon y TikTok Shop. Envíos a todo México. Contacto: hola@perro.cafe.`,
    "",
    "## Líneas para negocios",
    ...productLines.map((line) => link(line.name, routes.line(line.slug), line.summary)),
    "",
    "## Fichas técnicas de nuestros granos",
    ...beans.filter(hasFicha).map((bean) => link(bean.name, routes.ficha(bean.slug), bean.notes || undefined)),
    "",
    "## Comprar",
    link("Cotizar al mayoreo", routes.sales, "formulario de cotización para negocios"),
    link("Compra por bolsa", routes.menudeo, "bolsas de 250 g y 1 kg"),
    link("Kit para probar café de especialidad", routes.kit, "una muestra de cada grano"),
    link("Métodos de pago", routes.payments),
    "",
    "## Blog",
    ...blogs.flatMap((blog) => {
      const articles = getAllArticles().filter((a) => a.blog === blog.slug);
      return articles.length ? [`### ${blog.title}`, ...articles.map((a) => link(a.title, routes.article(a.blog, a.slug), a.description))] : [];
    }),
    "",
    "## Optional",
    link("Nosotros", routes.about),
    link("Aviso de privacidad", routes.privacy),
    link("Términos y condiciones", routes.terms),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
