import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { BrandMark } from "../BrandMark/BrandMark";
import { SiteFooter } from "../SiteFooter/SiteFooter";
import { SiteNav } from "../SiteNav/SiteNav";
import { StoryDialog, type Story } from "../StoryDialog/StoryDialog";
import { localPhoto, tinaField, useContent } from "../../cms";
import sesiones from "../../../content/sesiones.json";
import { SesionesDocument, type SesionesQuery } from "../../../tina/__generated__/types";
import styles from "./SessionsPage.module.css";

/** Marks each `[data-reveal]` inside the page as shown once it scrolls into view; `content` re-scans after an edit in the CMS. */
function useReveal(content: unknown) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? [];
    const show = (el: Element) => el.setAttribute("data-reveal", "shown");
    if (!("IntersectionObserver" in window)) {
      items.forEach(show);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content]);

  return ref;
}

const DATA = { sesiones } as unknown as SesionesQuery;

export function SessionsPage() {
  const page = useContent(SesionesDocument, "sesiones.json", DATA).sesiones;
  const pageRef = useReveal(page);
  const [open, setOpen] = useState<{ story: Story; origin: DOMRect } | null>(null);

  const openFrom = (story: Story) => (event: MouseEvent<HTMLElement>) =>
    setOpen({ story, origin: event.currentTarget.getBoundingClientRect() });

  return (
    <div className={styles.page} ref={pageRef}>
      <SiteNav light current="/sesiones/" />
      <a className={styles.home} href="/" aria-label="Nicolás Aguilera Velasco, inicio">
        <BrandMark compact />
      </a>
      <main>
        <header className={styles.hero}>
          <h1 className="visually-hidden">Sesiones de terapia</h1>
          <div className={styles.intro}>
            {page.intro?.map((paragraph, index) => (
              <p key={index} data-tina-field={tinaField(paragraph, "texto")}>
                {paragraph?.texto}
              </p>
            ))}
          </div>
          <p className={styles.lead} data-reveal data-tina-field={tinaField(page, "destacado")}>
            {page.destacado}
          </p>
          <ul className={styles.questions}>
            {page.preguntas?.map((question, index) => question && (
              <li key={index} data-reveal>
                <button
                  type="button"
                  className={styles.question}
                  onClick={openFrom(question)}
                  data-tina-field={tinaField(question, "titulo")}
                >
                  {question.titulo}
                </button>
              </li>
            ))}
          </ul>
        </header>

        <section className={styles.grid} aria-label="Lo que aparece en terapia">
          {page.fotos?.map((tile, index) => tile && (
            <button
              key={index}
              type="button"
              className={styles.tile}
              style={{ "--photo": `url(${localPhoto(tile.foto)})`, "--col": index % 3 } as CSSProperties}
              onClick={openFrom(tile)}
              data-reveal
              data-tina-field={tinaField(tile)}
            >
              <span className={styles.tileTitle}>{tile.titulo}</span>
            </button>
          ))}
        </section>

        <section className={styles.difference}>
          <div className={styles.differenceCopy} data-reveal>
            <h2 className={styles.heading} data-tina-field={tinaField(page, "diferenciaTitulo")}>
              {page.diferenciaTitulo}
            </h2>
            <p className={styles.differenceLead} data-tina-field={tinaField(page, "diferenciaEntradilla")}>
              {page.diferenciaEntradilla}
            </p>
            <p data-tina-field={tinaField(page, "diferenciaTexto")}>{page.diferenciaTexto}</p>
          </div>
        </section>
      </main>
      <div className={styles.end}>
        <nav className={styles.more} aria-label="Más sobre las sesiones">
          <a className={styles.moreLink} href="/sesiones/saber-mas/" data-tina-field={tinaField(page, "enlaceSaberMas")}>
            {page.enlaceSaberMas}
          </a>
        </nav>
        <SiteFooter />
      </div>
      <StoryDialog story={open?.story ?? null} origin={open?.origin ?? null} onClose={() => setOpen(null)} />
    </div>
  );
}
