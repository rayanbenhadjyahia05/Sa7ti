import type { Locale } from "./config";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("./dict/fr").then((m) => m.default),
  ar: () => import("./dict/ar").then((m) => m.default),
  en: () => import("./dict/en").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const loader = dictionaries[locale] || dictionaries.fr;
  return loader();
}
