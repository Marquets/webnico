import { useTina } from "tinacms/dist/react";
import ajustesJson from "../content/ajustes.json";
import { AjustesDocument, type AjustesQuery } from "../tina/__generated__/types";

export { tinaField } from "tinacms/dist/react";

/**
 * The page's content from its JSON file. Inside the TinaCMS admin it follows Nico's edits live.
 * `data` must be a module-level constant: a new object on every render loops useTina forever.
 * Pages cast their JSON `as unknown as XQuery`: the file lacks `__typename`, `id` and `_sys`, which no page reads.
 */
export function useContent<T extends object>(query: string, relativePath: string, data: T): T {
  return useTina({ query, variables: { relativePath }, data }).data;
}

const AJUSTES = { ajustes: ajustesJson } as unknown as AjustesQuery;

export function useAjustes() {
  const { ajustes } = useContent(AjustesDocument, "ajustes.json", AJUSTES);
  const digits = ajustes.telefono.replace(/\D/g, "");
  return { ...ajustes, tel: `tel:+${digits}`, whatsapp: `https://wa.me/${digits}` };
}
