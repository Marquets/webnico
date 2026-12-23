# Que Nico pueda editar la web (CMS)

Idea para más adelante: que Nico cambie textos y fotos sin saber programar, sin tocar el diseño.

## Decisión

Mantener el código actual (Vite + React en Netlify) y añadir **TinaCMS**, conectado al repo de GitHub.

- Nico entra en `tuweb.com/admin`: a un lado ve su web, al otro un panel con los campos. Lo que escribe cambia en directo; al pulsar "Guardar" se hace un commit y Netlify publica solo en 1–2 minutos.
- Diseño, colores, tipografía, ondas y animaciones quedan fijos: no puede romper la web sin querer.
- Plan gratuito de Tina Cloud: 2 usuarios (Nico y Marco). Nico necesita una cuenta de Tina Cloud.

### Qué podrá editar
- Cualquier texto que dejemos editable: frases, párrafos, títulos, preguntas de Sesiones y su texto, teléfono, email, tarifas.
- Fotos (subir y sustituir).
- Listas: añadir, quitar o reordenar (tarjetas de la rejilla de Sesiones, talleres de Encuentros, puntos de "¿Cómo sé si esto es para mí?").
- Formato básico en textos largos: negrita, cursiva, enlaces.

### Qué no (salvo que se lo preparemos)
- Cambiar el diseño.
- Crear páginas nuevas con otro diseño. Si hace falta (p. ej. una página por taller), se le prepara una plantilla.

## Alternativas descartadas
- **Decap CMS**: gratis y más sencillo de montar, pero son formularios sin vista previa y pide cuenta de GitHub.
- **Storyblok / Sanity**: más potentes de lo necesario para 5 páginas.
- **Rehacer en Webflow / Framer / Wix / Squarespace**: Nico podría mover el diseño, pero habría que reconstruir la web casi de cero, se perderían las ondas WebGL y las ventanas animadas, y cuesta 15–30 €/mes.

## Pasos
1. Sacar textos y fotos de los componentes a archivos de contenido, uno por página. Ahora están escritos dentro de los `.tsx` (p. ej. `src/components/SessionsPage/content.ts`).
2. Que cada página lea su archivo de contenido. El aspecto no cambia.
3. Configurar Tina: qué campos son editables y cuáles no.
4. Conectar el repo a Netlify (build y publicación ya están en `netlify.toml`) para que cada guardado se publique solo.
5. Opcional: edición en directo dentro de la página (hook `useTina` en cada página). Sin esto, Nico edita con el panel y ve el resultado al publicar.

Empezar por **Sesiones**: es la página con más texto y sirve de prueba antes del resto.

## Notas de contenido
- Los textos de la web son los de `Web Nico/1. WEB POR APARTADOS/*.docx`, con las erratas corregidas.
- Encuentros está oculta (fuera del menú y del pie, con `noindex`); solo se ve entrando a `/encuentros/`.

## Estado (diciembre 2026)
Hechos los pasos 1, 2, 3 y 5 en todas las páginas: los textos y fotos están en `content/*.json`, el esquema en `tina/config.ts` y cada página usa `useTina` (clic sobre la web → abre su campo).
Falta el paso 4: crear el proyecto en TinaCloud y poner `NEXT_PUBLIC_TINA_CLIENT_ID` y `TINA_TOKEN` en Netlify. Hasta entonces `npm run build` falla, porque `tinacms build` necesita esas claves.

### Fotos en el admin
Las fotos son «repo-based media»: `media.tina` con `publicFolder: "public"` y `mediaRoot: ""`, así que todo `public/` es la mediateca. Para que Nico pueda cambiarlas:

1. Haz commit y push a `main` de todas las fotos. Una foto que no está en GitHub (p. ej. `public/sesiones/horizonte.jpg` o `surfers.jpg` sin commit) no le llega a TinaCloud ni a Netlify.
2. Tina solo sincroniza la mediateca de la rama por defecto (`main`), y solo cuando `tina/config.ts` ya está en ella. En el panel del proyecto en app.tina.io, abre la pestaña **Media** y pulsa sincronizar. Así se arreglan las fotos que salían con 404 en `assets.tina.io`.
3. Pon `NEXT_PUBLIC_TINA_CLIENT_ID` y `TINA_TOKEN` en Netlify (paso 4). Sin ellos no se publica nada de lo que se guarda.
4. Para cambiar una foto, Nico pulsa el campo de la foto, sube la nueva y elige «Guardar». La foto queda en `public/…` y el campo apunta a `/carpeta/nombre.jpg`. Netlify la publica en 1–2 minutos.
5. Nombres de archivo en minúsculas, sin espacios ni tildes (`mar-calma.jpg`). El gestor no renombra ni recorta: hay que subir otra foto.

Mientras no se sincronice, `localPhoto()` (en `src/cms.ts`) quita el prefijo `assets.tina.io`. Por eso una foto recién subida no sale en la vista previa hasta el siguiente deploy. Cuando el paso 2 funcione, se puede probar a quitarlo para ver la foto nueva al momento.

### Probar en local
`tinacms` falla si la ruta del proyecto tiene espacios (`my things`). Hay que pasarle una ruta sin espacios a través de un enlace simbólico:

```bash
ln -s "$PWD" ~/webnico
npx tinacms dev --rootPath ~/webnico -c vite
```

Después abre `http://localhost:5173/admin/index.html`. En modo local, al pulsar «Save» se escriben los JSON de `content/` directamente.
