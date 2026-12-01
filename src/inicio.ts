import { useContent } from "./cms";
import inicio from "../content/inicio.json";
import { InicioDocument, type InicioQuery } from "../tina/__generated__/types";

const DATA = { inicio } as unknown as InicioQuery;

export const useInicio = () => useContent(InicioDocument, "inicio.json", DATA).inicio;
