import { BrandMark } from "../BrandMark/BrandMark";
import { SiteFooter } from "../SiteFooter/SiteFooter";
import { SiteNav } from "../SiteNav/SiteNav";
import { tinaField, useContent } from "../../cms";
import saberMas from "../../../content/saberMas.json";
import { SaberMasDocument, type SaberMasQuery } from "../../../tina/__generated__/types";
import styles from "./ReadingPage.module.css";

const DATA = { saberMas } as unknown as SaberMasQuery;

export function ReadingPage() {
  const page = useContent(SaberMasDocument, "saberMas.json", DATA).saberMas;

  return (
    <div className={styles.page}>
      <SiteNav light />
      <a className={styles.home} href="/" aria-label="Nicolás Aguilera Velasco, inicio">
        <BrandMark compact />
      </a>
      <main className={styles.main}>
        <article className={styles.text}>
          <h1 className="visually-hidden">Si quieres saber más</h1>
          {page.partes?.map((part, index) => (
            <div key={index} className={styles.part}>
              {part?.parrafos?.map((paragraph, i) => (
                <p key={i} data-tina-field={tinaField(paragraph, "texto")}>
                  {paragraph?.texto}
                </p>
              ))}
            </div>
          ))}
          <section className={styles.part} aria-labelledby="como-son">
            <h2 id="como-son" className={styles.heading} data-tina-field={tinaField(page, "comoSonTitulo")}>
              {page.comoSonTitulo}
            </h2>
            <ul className={styles.list}>
              {page.comoSon?.map((item, i) => (
                <li key={i} data-tina-field={tinaField(page, "comoSon", i)}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className={styles.part} aria-labelledby="tarifas">
            <h2 id="tarifas" className={styles.heading} data-tina-field={tinaField(page, "tarifasTitulo")}>
              {page.tarifasTitulo}
            </h2>
            <p data-tina-field={tinaField(page, "tarifasIntro")}>{page.tarifasIntro}</p>
            <dl className={styles.prices}>
              {page.precios?.map((price, i) => (
                <div key={i} data-tina-field={tinaField(price)}>
                  <dt>{price?.concepto}</dt>
                  <dd>{price?.precio}</dd>
                </div>
              ))}
            </dl>
            <p data-tina-field={tinaField(page, "pago")}>{page.pago}</p>
          </section>
          <div className={styles.actions}>
            <a className={styles.talk} href="/contacto/" data-tina-field={tinaField(page, "boton")}>
              {page.boton}
            </a>
            <a className={styles.back} href="/sesiones/" data-tina-field={tinaField(page, "enlaceVolver")}>
              {page.enlaceVolver}
            </a>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
