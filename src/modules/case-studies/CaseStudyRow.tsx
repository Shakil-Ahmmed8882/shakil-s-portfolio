import Image from "next/image";
import type { TCaseStudy } from "./data/caseStudies";
import styles from "./CaseStudies.module.css";

type Props = {
  study: TCaseStudy;
  open: boolean;
  onToggle: (id: string) => void;
};

export const CaseStudyRow = ({ study, open, onToggle }: Props) => {
  const panelId = `case-study-panel-${study.id}`;

  return (
    <article className={styles.row} data-open={open}>
      <h3>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onToggle(study.id)}
        >
          <span className={styles.thumb}>
            <Image src={study.cover} alt="" fill sizes="92px" className={styles.image} />
          </span>
          <span className={styles.name}>{study.name}</span>
          <span className={styles.short}>{study.summary}</span>
          <span aria-hidden="true" className={styles.openName}>
            {study.name}
          </span>
          <span aria-hidden="true" className={styles.sign} />
        </button>
      </h3>
      <div id={panelId} className={styles.panel}>
        <div className={styles.content}>
          <div className={styles.details}>
            <div className={styles.cover}>
              <Image src={study.cover} alt="" fill sizes="(max-width: 1023px) 100vw, 440px" className={styles.image} />
            </div>
            <p className={styles.summary}>{study.summary}</p>
            <p className={styles.description}>{study.description}</p>
            <a href={study.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
              Read case study <span aria-hidden="true">↗</span>
              <span className="sr-only">: {study.name} (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
