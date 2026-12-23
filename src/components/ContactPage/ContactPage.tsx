import type { CSSProperties, ReactNode } from "react";
import { BrandMark } from "../BrandMark/BrandMark";
import { SiteFooter } from "../SiteFooter/SiteFooter";
import { SiteNav } from "../SiteNav/SiteNav";
import { tinaField, useAjustes, useContent } from "../../cms";
import contacto from "../../../content/contacto.json";
import { ContactoDocument, type ContactoQuery } from "../../../tina/__generated__/types";
import styles from "./ContactPage.module.css";

const DATA = { contacto } as unknown as ContactoQuery;

/** One terracotta tile of the floor; `n` picks which of the nine slices of Nico's photo it is. */
function Tile({ n, children }: { n: number; children?: ReactNode }) {
  return (
    <div
      className={`${styles.tile} ${children ? styles.filled : ""}`}
      style={{ "--tile": `url(/contacto/baldosa-${n}.jpg)` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function ContactPage() {
  const page = useContent(ContactoDocument, "contacto.json", DATA).contacto;
  const { escribimos, vemos } = page;
  const { nombre, telefono, tel, whatsapp, email } = useAjustes();
  const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${nombre}\nTEL;TYPE=CELL:${telefono}\nEMAIL:${email}\nEND:VCARD`;

  return (
    <div className={styles.page}>
      <SiteNav light current="/contacto/" />
      <a className={styles.home} href="/" aria-label="Nicolás Aguilera Velasco, inicio">
        <BrandMark compact />
      </a>
      <main>
        <header className={styles.hero}>
          <h1 className="visually-hidden">Contacto</h1>
          <p className={styles.motto} data-tina-field={tinaField(page, "lema")}>
            {page.lema}
          </p>
        </header>

        <div className={styles.floor}>
          <Tile n={1} />
          <Tile n={2}>
            <p className={styles.intro} data-tina-field={tinaField(page, "intro")}>
              {page.intro}
            </p>
          </Tile>
          <Tile n={3} />

          <Tile n={4}>
            <section className={styles.way} aria-labelledby="llamamos">
              <h2 id="llamamos" className={styles.wayTitle} data-tina-field={tinaField(page, "llamamos")}>
                {page.llamamos}
              </h2>
              <a className={styles.phone} href={tel}>
                {telefono}
              </a>
              <a className={styles.action} href={`data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`} download="nico-aguilera.vcf">
                Guardar contacto
              </a>
            </section>
          </Tile>
          <Tile n={5}>
            <section className={styles.way} aria-labelledby="escribimos">
              <h2 id="escribimos" className={styles.wayTitle} data-tina-field={tinaField(escribimos, "titulo")}>
                {escribimos?.titulo}
              </h2>
              <p data-tina-field={tinaField(escribimos, "texto")}>{escribimos?.texto}</p>
              <div className={styles.actions}>
                <a className={styles.action} href={whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a className={styles.action} href={`mailto:${email}`}>
                  Email
                </a>
              </div>
            </section>
          </Tile>
          <Tile n={6}>
            <section className={styles.way} aria-labelledby="vemos">
              <h2 id="vemos" className={styles.wayTitle} data-tina-field={tinaField(vemos, "titulo")}>
                {vemos?.titulo}
              </h2>
              <p data-tina-field={tinaField(vemos, "texto")}>{vemos?.texto}</p>
              <a
                className={styles.action}
                href={`${whatsapp}?text=${encodeURIComponent(vemos?.mensaje ?? "")}`}
                target="_blank"
                rel="noreferrer"
                data-tina-field={tinaField(vemos, "boton")}
              >
                {vemos?.boton}
              </a>
            </section>
          </Tile>

          <Tile n={7} />
          <Tile n={8}>
            <BrandMark className={styles.stamp} />
          </Tile>
          <Tile n={9} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
