import Image from "next/image";
import { Lora, Work_Sans } from "next/font/google";
import type { NavigationMapContent } from "@/lib/storymap/types";
import { InlineText } from "../InlineText";
import styles from "./NavigationMap.module.css";

// The map's own typography (Lora titles + Work Sans text), as in MapaFin.
const lora = Lora({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-map-display",
  display: "swap",
});
const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-map-body",
  display: "swap",
});

const px = (value: number) => `${value}px`;

/**
 * The "Mapa de navegación": an SVG landscape with the concept cards laid
 * on top at fixed stage coordinates. All copy and positions come from
 * content/mapa-navegacion.json. Render it inside a scaler — it is
 * `stage.width × stage.height` pixels at scale 1.
 */
export function NavigationMap({ content }: { content: NavigationMapContent }) {
  const { stage, strip } = content;
  const display = styles.display;

  return (
    <div
      className={`${styles.stage} ${lora.variable} ${workSans.variable}`}
      style={{ width: px(stage.width), height: px(stage.height) }}
    >
      <Image
        className={styles.bg}
        src={content.background.src}
        width={content.background.width}
        height={content.background.height}
        alt=""
        unoptimized
      />

      <div className={styles.ttl}>
        <h3 className={`${styles.ttlT} ${styles.halo} ${display}`}>{content.title}</h3>
        <p className={`${styles.ttlS} ${styles.halo} ${display}`}>{content.subtitle}</p>
      </div>

      {content.fields.map((field) => (
        <div
          key={field.kind}
          className={`${styles.peaklbl} ${styles[field.kind]} ${display}`}
          style={{ left: px(field.left), top: px(field.top) }}
        >
          {field.label}
        </div>
      ))}

      <div className={styles.axistitle} style={{ top: px(content.axisTitle.top) }}>
        {content.axisTitle.text}
      </div>
      <div
        className={styles.spine}
        style={{ top: px(content.spine.top), height: px(content.spine.height) }}
        aria-hidden="true"
      >
        {content.spine.drops.map((top) => (
          <i key={top} className={styles.drop} style={{ top: px(top) }} />
        ))}
      </div>
      {content.axes.map((axis) => (
        <div key={axis.name} className={styles.axis} style={{ top: px(axis.top) }}>
          <div className={`${styles.anm} ${display}`}>{axis.name}</div>
          <div className={styles.asub}>{axis.chapter}</div>
          <div className={styles.asub2}>{axis.summary}</div>
        </div>
      ))}

      {content.cells.map((cell) => (
        <div
          key={`${cell.left}-${cell.top}`}
          className={styles.cell}
          style={{ left: px(cell.left), top: px(cell.top), width: px(cell.width) }}
        >
          {cell.cards.map((card) => (
            <div key={card.title} className={`${styles.card} ${styles[card.kind]}`}>
              <span className={`${styles.cardTitle} ${display}`}>{card.title}</span>
              <span className={styles.cardAuthors}>{card.authors}</span>
              <span className={styles.cardLink}>{card.link}</span>
            </div>
          ))}
        </div>
      ))}

      <div className={styles.hub} style={{ top: px(content.hub.top) }}>
        <span className={`${styles.hubTitle} ${display}`}>{content.hub.title}</span>
        <span className={styles.hubBody}>{content.hub.body}</span>
      </div>

      <div className={styles.cfg} style={{ top: px(content.synthesis.top) }}>
        <div className={styles.cfgh}>
          <div className={`${styles.cfgt} ${display}`}>{content.synthesis.title}</div>
          <div className={styles.cfgsub}>{content.synthesis.subtitle}</div>
        </div>
        <div className={styles.cfgd}>
          <InlineText text={content.synthesis.body} />
        </div>
      </div>

      <div className={styles.strip} style={{ top: px(strip.top) }}>
        <p className={styles.metodo}>
          <InlineText text={strip.method} />
        </p>
        <p className={styles.escala}>
          <InlineText text={strip.scale} />
        </p>
        <p className={styles.desacuerdo}>
          <InlineText text={strip.disagreement} />
        </p>
        <h4 className={`${styles.ptTitle} ${display}`}>{strip.bridgesTitle}</h4>
        <ul className={styles.ptg}>
          {strip.bridges.map((bridge) => (
            <li key={bridge} className={styles.p}>
              <InlineText text={bridge} />
            </li>
          ))}
        </ul>
        <div className={styles.legend}>
          {strip.legend.map((item) => (
            <span key={item.kind} className={styles.legendItem}>
              <i className={`${styles.swatch} ${styles[item.kind]}`} /> {item.label}
            </span>
          ))}
          <span className={styles.legendItem}>{strip.legendNote}</span>
        </div>
      </div>
    </div>
  );
}
