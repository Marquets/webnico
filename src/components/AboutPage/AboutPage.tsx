import { useState, type CSSProperties, type MouseEvent } from "react";
import { BrandMark } from "../BrandMark/BrandMark";
import { SiteFooter } from "../SiteFooter/SiteFooter";
import { SiteNav } from "../SiteNav/SiteNav";
import { StoryDialog, type Story } from "../StoryDialog/StoryDialog";
import { localPhoto, tinaField, useAjustes, useContent } from "../../cms";
import sobreMi from "../../../content/sobreMi.json";
import { SobreMiDocument, type SobreMiQuery } from "../../../tina/__generated__/types";
import styles from "./AboutPage.module.css";

const DATA = { sobreMi } as unknown as SobreMiQuery;

type ParagraphList = ({ texto: string } | null)[] | null | undefined;

function Paragraphs({ items }: { items: ParagraphList }) {
  return items?.map((paragraph, i) => (
    <p key={i} data-tina-field={tinaField(paragraph, "texto")}>
      {paragraph?.texto}
    </p>
  ));
}

export function AboutPage() {
  const page = useContent(SobreMiDocument, "sobreMi.json", DATA).sobreMi;
  const { franja1, franja2, franja3 } = page;
  const { telefono, tel } = useAjustes();
  const [open, setOpen] = useState<{ story: Story; origin: DOMRect } | null>(null);

  const openFrom = (story: Story) => (event: MouseEvent<HTMLElement>) =>
    setOpen({ story, origin: event.currentTarget.getBoundingClientRect() });

  return (
    <div className={styles.page}>
      <SiteNav light current="/sobre-mi/" />
      <a className={styles.home} href="/" aria-label="Nicolás Aguilera Velasco, inicio">
        <BrandMark compact />
      </a>
      <main>
        <header className={styles.hero} role="img" aria-label="Nicolás, retrato entre la vegetación">
          <h1 className="visually-hidden">Sobre mí</h1>
        </header>

        <p className={styles.motto} data-tina-field={tinaField(page, "lema")}>
          {page.lema}
        </p>

        <section className={`${styles.band} ${styles.olive}`}>
          <div className={styles.text}>
            <Paragraphs items={franja1?.parrafos} />
          </div>
          <div
            className={styles.photo}
            style={{ "--photo": `url(${localPhoto(franja1?.foto)})` } as CSSProperties}
            data-tina-field={tinaField(franja1, "foto")}
          />
        </section>

        <section className={`${styles.band} ${styles.lavender}`}>
          <div className={`${styles.text} ${styles.centered}`}>
            <Paragraphs items={franja2?.antes} />
            <p className={styles.quote} data-tina-field={tinaField(franja2, "cita")}>
              {franja2?.cita}
            </p>
            <Paragraphs items={franja2?.despues} />
          </div>
        </section>

        <section className={`${styles.band} ${styles.peach}`}>
          <div
            className={styles.photo}
            style={{ "--photo": `url(${localPhoto(franja3?.foto)})` } as CSSProperties}
            data-tina-field={tinaField(franja3, "foto")}
          />
          <div className={styles.text}>
            <Paragraphs items={franja3?.parrafos} />
            <div className={styles.bubbles}>
              {page.burbujas?.map((story, i) => story && (
                <button
                  key={i}
                  type="button"
                  className={styles.bubble}
                  style={{ "--photo": `url(${localPhoto(story.foto)})` } as CSSProperties}
                  onClick={openFrom(story)}
                  data-tina-field={tinaField(story)}
                >
                  <span>{story.titulo}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
      <div className={styles.end}>
        <p className={styles.ask}>
          <span data-tina-field={tinaField(page, "pregunta")}>{page.pregunta}</span>
          <a className={styles.phone} href={tel}>
            {telefono}
          </a>
        </p>
        <SiteFooter />
      </div>
      <StoryDialog story={open?.story ?? null} origin={open?.origin ?? null} onClose={() => setOpen(null)} />
    </div>
  );
}
