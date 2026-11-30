import slugs from "./indexable-singles.json";

/**
 * Mensagens individuais que seguem indexáveis (tiveram cliques ou 10+ impressões
 * no Search Console, mai a nov/2026). As demais viram noindex,follow e saem do
 * sitemap: o conteúdo continua acessível pelas páginas de categoria.
 */
const SET = new Set<string>(slugs as string[]);

export function isSingleIndexable(slug: string): boolean {
  return SET.has(slug);
}
