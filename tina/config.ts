import { defineConfig, type Collection, type TinaField } from "tinacms";

const branch = process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.HEAD || "main";

const parrafos = (name: string, label: string): TinaField => ({
  type: "object",
  name,
  label,
  list: true,
  ui: { itemProps: (item) => ({ label: item?.texto?.slice(0, 60) || "Párrafo" }) },
  fields: [{ type: "string", name: "texto", label: "Texto", required: true, ui: { component: "textarea" } }],
});

const lista = (name: string, label: string, description?: string): TinaField => ({
  type: "string",
  name,
  label,
  description,
  list: true,
});

const foto = (name: string, label: string, description: string): TinaField => ({
  type: "image",
  name,
  label,
  description,
  required: true,
});

// Lo que se abre en la ventana al pulsar una pregunta, una foto o una burbuja.
const ventana = (name: string, label: string, conFoto: boolean): TinaField => ({
  type: "object",
  name,
  label,
  list: true,
  ui: { itemProps: (item) => ({ label: item?.titulo || "Sin título" }) },
  fields: [
    { type: "string", name: "titulo", label: "Título", required: true },
    ...(conFoto ? [foto("foto", "Foto", "Formato cuadrado, unos 1000×1000 px.")] : []),
    {
      type: "object",
      name: "cuerpo",
      label: "Texto de la ventana",
      list: true,
      ui: {
        itemProps: (item) => ({
          label:
            item?.tipo === "lista" ? `Lista (${item?.elementos?.length ?? 0})` : item?.texto?.slice(0, 60) || "Bloque",
        }),
        defaultItem: { tipo: "parrafo" },
      },
      fields: [
        {
          type: "string",
          name: "tipo",
          label: "Tipo",
          required: true,
          options: [
            { value: "parrafo", label: "Párrafo" },
            { value: "subtitulo", label: "Subtítulo" },
            { value: "lista", label: "Lista de puntos" },
          ],
        },
        {
          type: "string",
          name: "texto",
          label: "Texto",
          description: "Para párrafos y subtítulos.",
          ui: { component: "textarea" },
        },
        lista("elementos", "Puntos de la lista", "Solo para el tipo «Lista de puntos»."),
      ],
    },
  ],
});

// Cada página es un único archivo: Nico la edita, pero no puede crear ni borrar páginas.
const pagina = (name: string, label: string, url: string, fields: TinaField[]): Collection => ({
  name,
  label,
  path: "content",
  match: { include: name },
  format: "json",
  ui: { allowedActions: { create: false, delete: false }, router: () => url },
  fields,
});

const texto = (name: string, label: string, largo = false): TinaField => ({
  type: "string",
  name,
  label,
  required: true,
  ...(largo ? { ui: { component: "textarea" } } : {}),
});

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,

  build: { outputFolder: "admin", publicFolder: "public" },
  // The site's photos live in public/<page>/, so the media library starts at public/ itself.
  media: { tina: { mediaRoot: "", publicFolder: "public" } },

  schema: {
    collections: [
      pagina("ajustes", "Datos de contacto y pie", "/", [
        texto("nombre", "Nombre en el pie de página"),
        {
          ...texto("telefono", "Teléfono"),
          description: "Con prefijo, p. ej. +34 679 667 357. Los enlaces de llamada y WhatsApp salen de aquí.",
        },
        texto("email", "Email"),
      ]),
      pagina("inicio", "Inicio", "/", [
        texto("frase", "Frase junto a la foto", true),
        texto("lema", "Frase sobre la orilla", true),
        texto("pregunta", "Pregunta final", true),
        texto("boton", "Texto del botón"),
      ]),
      pagina("sesiones", "Sesiones de terapia", "/sesiones/", [
        parrafos("intro", "Introducción"),
        texto("destacado", "Frase destacada", true),
        ventana("preguntas", "Preguntas", false),
        ventana("fotos", "Rejilla de fotos", true),
        texto("diferenciaTitulo", "«¿Qué me diferencia?»: título"),
        texto("diferenciaEntradilla", "«¿Qué me diferencia?»: entradilla", true),
        texto("diferenciaTexto", "«¿Qué me diferencia?»: texto", true),
        texto("enlaceSaberMas", "Enlace a «Si quieres saber más»"),
      ]),
      pagina("saberMas", "Sesiones: Si quieres saber más", "/sesiones/saber-mas/", [
        {
          type: "object",
          name: "partes",
          label: "Texto",
          description: "Cada parte se separa de la siguiente con más aire.",
          list: true,
          ui: { itemProps: (item) => ({ label: item?.parrafos?.[0]?.texto?.slice(0, 60) || "Parte" }) },
          fields: [parrafos("parrafos", "Párrafos")],
        },
        texto("comoSonTitulo", "«¿Cómo son las sesiones?»: título"),
        lista("comoSon", "«¿Cómo son las sesiones?»: puntos"),
        texto("tarifasTitulo", "Tarifas: título"),
        texto("tarifasIntro", "Tarifas: frase de entrada", true),
        {
          type: "object",
          name: "precios",
          label: "Tarifas: precios",
          list: true,
          ui: { itemProps: (item) => ({ label: `${item?.concepto ?? ""} ${item?.precio ?? ""}`.trim() || "Precio" }) },
          fields: [texto("concepto", "Concepto"), { ...texto("precio", "Precio"), description: "Por ejemplo: 50€" }],
        },
        texto("pago", "Tarifas: forma de pago", true),
        texto("boton", "Texto del botón"),
        texto("enlaceVolver", "Enlace para volver"),
      ]),
      pagina("encuentros", "Encuentros", "/encuentros/", [
        texto("intro", "Introducción", true),
        {
          type: "object",
          name: "grupo",
          label: "En grupo",
          fields: [
            texto("titulo", "Título"),
            texto("entradilla", "Entradilla", true),
            lista("presencial", "Presencial"),
            lista("online", "Online"),
          ],
        },
        {
          type: "object",
          name: "contigo",
          label: "Contigo",
          fields: [texto("titulo", "Título"), texto("entradilla", "Entradilla", true), parrafos("parrafos", "Párrafos")],
        },
        texto("pregunta", "Pregunta final"),
      ]),
      pagina("sobreMi", "Sobre mí", "/sobre-mi/", [
        texto("lema", "Frase bajo el retrato", true),
        {
          type: "object",
          name: "franja1",
          label: "Franja verde",
          fields: [parrafos("parrafos", "Párrafos"), foto("foto", "Foto", "Vertical, unos 1000×1400 px.")],
        },
        {
          type: "object",
          name: "franja2",
          label: "Franja lavanda",
          fields: [
            parrafos("antes", "Párrafos antes de la cita"),
            texto("cita", "Cita destacada", true),
            parrafos("despues", "Párrafos después de la cita"),
          ],
        },
        {
          type: "object",
          name: "franja3",
          label: "Franja melocotón",
          fields: [foto("foto", "Foto", "Vertical, unos 1000×1400 px."), parrafos("parrafos", "Párrafos")],
        },
        ventana("burbujas", "Burbujas", true),
        texto("pregunta", "Pregunta final"),
      ]),
      pagina("contacto", "Contacto", "/contacto/", [
        texto("lema", "Frase de portada", true),
        texto("intro", "Introducción", true),
        texto("llamamos", "«Nos llamamos»: título"),
        {
          type: "object",
          name: "escribimos",
          label: "Nos escribimos",
          fields: [texto("titulo", "Título"), texto("texto", "Texto", true)],
        },
        {
          type: "object",
          name: "vemos",
          label: "Nos vemos",
          fields: [
            texto("titulo", "Título"),
            texto("texto", "Texto", true),
            texto("boton", "Texto del botón"),
            { ...texto("mensaje", "Mensaje de WhatsApp", true), description: "Lo que aparece ya escrito al pulsar el botón." },
          ],
        },
      ]),
    ],
  },
});
