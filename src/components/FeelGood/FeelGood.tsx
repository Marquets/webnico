import { tinaField } from "../../cms";
import { useInicio } from "../../inicio";
import styles from "./FeelGood.module.css";

export function FeelGood() {
  const inicio = useInicio();

  return (
    <section className={styles.feature} id="services">
      <div className={styles.band}>
        <div className={styles.photo} role="img" aria-label="Nicolás sitting against a stone wall" />
        <div className={styles.copy}>
          <p className={styles.lead} data-tina-field={tinaField(inicio, "frase")}>
            {inicio.frase}
          </p>
        </div>
      </div>
    </section>
  );
}
