import { BrandMark } from "../BrandMark/BrandMark";
import { SiteFooter } from "../SiteFooter/SiteFooter";
import { SiteNav } from "../SiteNav/SiteNav";
import { tinaField, useAjustes, useContent } from "../../cms";
import encuentros from "../../../content/encuentros.json";
import { EncuentrosDocument, type EncuentrosQuery } from "../../../tina/__generated__/types";
import styles from "./EncountersPage.module.css";

const DATA = { encuentros } as unknown as EncuentrosQuery;

type Grupo = EncuentrosQuery["encuentros"]["grupo"];

function OfferList({ title, grupo, field }: { title: string; grupo: Grupo; field: "presencial" | "online" }) {
  return (
    <div className={styles.column}>
      <h3 className={styles.columnTitle}>{title}</h3>
      <ul className={styles.offers}>
        {grupo?.[field]?.map((offer, i) => (
          <li key={i} data-tina-field={tinaField(grupo, field, i)}>
            {offer}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One screen on one photo, as in Nico's layout: the intro, both kinds of encounter side by side, a way to ask. */
export function EncountersPage() {
  const page = useContent(EncuentrosDocument, "encuentros.json", DATA).encuentros;
  const { grupo, contigo } = page;
  const { telefono, tel } = useAjustes();

  return (
    <div className={styles.page}>
      <SiteNav light current="/encuentros/" />
      <a className={styles.home} href="/" aria-label="Nicolás Aguilera Velasco, inicio">
        <BrandMark compact />
      </a>
      <main className={styles.main}>
        <h1 className="visually-hidden">Encuentros</h1>
        <p className={styles.intro} data-tina-field={tinaField(page, "intro")}>
          {page.intro}
        </p>

        <div className={styles.pair}>
          <section className={styles.block} id="en-grupo" aria-labelledby="en-grupo-title">
            <h2 id="en-grupo-title" className={styles.heading} data-tina-field={tinaField(grupo, "titulo")}>
              {grupo?.titulo}
            </h2>
            <p className={styles.lead} data-tina-field={tinaField(grupo, "entradilla")}>
              {grupo?.entradilla}
            </p>
            <OfferList title="Presencial" grupo={grupo} field="presencial" />
            <OfferList title="Online" grupo={grupo} field="online" />
          </section>

          <section className={styles.block} id="contigo" aria-labelledby="contigo-title">
            <h2 id="contigo-title" className={styles.heading} data-tina-field={tinaField(contigo, "titulo")}>
              {contigo?.titulo}
            </h2>
            <p className={styles.lead} data-tina-field={tinaField(contigo, "entradilla")}>
              {contigo?.entradilla}
            </p>
            {contigo?.parrafos?.map((paragraph, i) => (
              <p key={i} data-tina-field={tinaField(paragraph, "texto")}>
                {paragraph?.texto}
              </p>
            ))}
          </section>
        </div>

        <p className={styles.ask}>
          <span data-tina-field={tinaField(page, "pregunta")}>{page.pregunta}</span>
          <a className={styles.phone} href={tel}>
            {telefono}
          </a>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
