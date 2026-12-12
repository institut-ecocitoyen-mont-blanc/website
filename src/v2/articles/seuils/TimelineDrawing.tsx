import { fr } from "@/v2/lib/typo";
import styles from "./drawing.module.css";

// Time runs down the page, from 2005 at the top to 2050 at the bottom, on one
// scale for both columns: the gaps between the dots are the gaps between the
// years.
const TOP = 90;
const PER_YEAR = 6.5;
const y = (year: number) => TOP + (year - 2005) * PER_YEAR;

// The WHO on the left, its labels to its left; Europe on the right, its
// labels to its right. The space between the two lines holds only the link.
// Labels keep clear of the rings drawn around the two 10s.
const OMS_X = 134;
const EU_X = 206;
const LEFT = OMS_X - 16;
const RIGHT = EU_X + 16;
// A label starts level with its dot, then goes down one line at a time.
const MID = 4.5;
const LINE = 16;

// From the WHO level of 2005 to the European limit of 2030: both are 10.
const LINK = `M${OMS_X} ${y(2005)}C${OMS_X + 56} ${y(2005)} ${EU_X - 56} ${y(2030)} ${EU_X} ${y(2030)}`;

/**
 * The calendars of the WHO and of Europe for PM2.5, annual mean, as a
 * vertical timeline. Filled dots are levels that apply, hollow dots the two
 * directives, and the dashed stretch runs to the « perspective » of 2050. A
 * dotted curve ties the WHO's 10 of 2005 to the European 10 of 2030.
 */
export function TimelineDrawing() {
  return (
    <svg
      viewBox="0 0 360 428"
      role="img"
      aria-labelledby="seu-fr-title seu-fr-desc"
    >
      <title id="seu-fr-title">
        Les calendriers de l’OMS et de l’Europe pour les PM2,5
      </title>
      <desc id="seu-fr-desc">
        {fr(
          "Une frise verticale, de 2005 en haut à 2050 en bas, pour les particules PM2,5 en moyenne sur l’année. À gauche, l’OMS recommande 10 µg/m³ en 2005, puis 5 µg/m³ en 2021. À droite, une directive européenne de 2008 rend 25 µg/m³ obligatoires en 2015. Une directive de 2024 rend 10 µg/m³ obligatoires au 1er janvier 2030. Des tirets mènent ensuite à 2050 au plus tard : l’alignement sur l’OMS, une « perspective ». Une courbe en pointillés relie le 10 de l’OMS en 2005 au 10 européen de 2030.",
        )}
      </desc>
      <defs>
        <linearGradient id="seu-fr-fade" x1="0" y1="0" x2="0" y2="1">
          <stop className={styles.fadeFrom} offset="0" />
          <stop className={styles.fadeTo} offset="1" />
        </linearGradient>
      </defs>

      <text className={styles.title} x="180" y="17" textAnchor="middle">
        {fr("Particules PM2,5, moyenne sur l’année")}
      </text>
      <text className={`${styles.head} ${styles.oms}`} x={LEFT} y="45" textAnchor="end">
        OMS
      </text>
      <text className={styles.sub} x={LEFT} y="62" textAnchor="end">
        niveau recommandé
      </text>
      <text className={styles.head} x={RIGHT} y="45">
        Europe
      </text>
      <text className={styles.sub} x={RIGHT} y="62">
        valeur limite
      </text>

      {/* The WHO line. Its level of 2021 still holds: the line fades out. */}
      <line className={styles.omsLine} x1={OMS_X} y1={y(2005)} x2={OMS_X} y2={y(2021)} />
      <rect x={OMS_X - 1.5} y={y(2021)} width="3" height="42" fill="url(#seu-fr-fade)" />

      {/* The European line, dashed after 2030. */}
      <line className={styles.euLine} x1={EU_X} y1={y(2008)} x2={EU_X} y2={y(2030)} />
      <line className={styles.euLater} x1={EU_X} y1={y(2030)} x2={EU_X} y2={y(2050)} />

      {/* The same 10, twenty-five years apart. */}
      <path className={styles.link} d={LINK} />
      <circle className={styles.ring} cx={OMS_X} cy={y(2005)} r="11" />
      <circle className={styles.ring} cx={EU_X} cy={y(2030)} r="11" />

      {/* WHO milestones. */}
      <circle className={styles.omsDot} cx={OMS_X} cy={y(2005)} r="6" />
      <text x={LEFT} y={y(2005) + MID} textAnchor="end">
        <tspan className={styles.year}>2005</tspan>
        <tspan className={`${styles.value} ${styles.oms}`} x={LEFT} dy={LINE}>
          {fr("10 µg/m³")}
        </tspan>
      </text>
      <circle className={styles.omsDot} cx={OMS_X} cy={y(2021)} r="6" />
      <text x={LEFT} y={y(2021) + MID} textAnchor="end">
        <tspan className={styles.year}>2021</tspan>
        <tspan className={`${styles.value} ${styles.oms}`} x={LEFT} dy={LINE}>
          {fr("5 µg/m³")}
        </tspan>
        <tspan className={styles.note} x={LEFT} dy={LINE}>
          divisé par deux
        </tspan>
      </text>

      {/* European milestones: hollow for a directive, filled for a level
          that becomes binding. */}
      <circle className={styles.euText} cx={EU_X} cy={y(2008)} r="5.5" />
      <text x={RIGHT} y={y(2008) + MID}>
        <tspan className={styles.year}>2008</tspan>
        <tspan dx="5">directive</tspan>
      </text>
      <circle className={styles.euDot} cx={EU_X} cy={y(2015)} r="6" />
      <text x={RIGHT} y={y(2015) + MID}>
        <tspan className={styles.year}>2015</tspan>
        <tspan className={styles.value} x={RIGHT} dy={LINE}>
          {fr("25 µg/m³")}
        </tspan>
        <tspan dx="5">obligatoire</tspan>
      </text>
      <circle className={styles.euText} cx={EU_X} cy={y(2024)} r="5.5" />
      <text x={RIGHT} y={y(2024) + MID}>
        <tspan className={styles.year}>2024</tspan>
        <tspan dx="5">directive</tspan>
      </text>
      <circle className={styles.euDot} cx={EU_X} cy={y(2030)} r="6" />
      <text x={RIGHT} y={y(2030) + MID}>
        <tspan className={styles.year}>1er janvier 2030</tspan>
        <tspan className={`${styles.value} ${styles.oms}`} x={RIGHT} dy={LINE}>
          {fr("10 µg/m³")}
        </tspan>
        <tspan dx="5">obligatoire</tspan>
      </text>
      <circle className={styles.euLaterDot} cx={EU_X} cy={y(2050)} r="5.5" />
      <text x={RIGHT} y={y(2050) + MID}>
        <tspan className={styles.year}>2050 au plus tard</tspan>
        <tspan x={RIGHT} dy={LINE}>
          {fr("alignement sur l’OMS,")}
        </tspan>
        <tspan x={RIGHT} dy={LINE}>
          {fr("une « perspective »")}
        </tspan>
      </text>
    </svg>
  );
}
