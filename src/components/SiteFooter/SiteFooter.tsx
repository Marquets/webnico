import { tinaField, useAjustes } from "../../cms";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const ajustes = useAjustes();

  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <a href="/sesiones/">Sesiones de terapia</a>
        <a href="/sobre-mi/">Sobre mí</a>
        <a href="/contacto/">Contacto</a>
      </div>
      <span className={styles.name} data-tina-field={tinaField(ajustes, "nombre")}>
        {ajustes.nombre}
      </span>
      <a className={`eyebrow ${styles.email}`} href={`mailto:${ajustes.email}`} data-tina-field={tinaField(ajustes, "email")}>
        {ajustes.email}
      </a>
    </footer>
  );
}
