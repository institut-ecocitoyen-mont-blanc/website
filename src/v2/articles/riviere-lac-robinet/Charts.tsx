import type { CSSProperties, ReactNode } from "react";
import { fr } from "@/v2/lib/typo";
import {
  BATHING_MARKS,
  ECOLI,
  NETWORKS_LATEST,
  PASSY_ILES_2026,
  RIVER_STATES_2026,
} from "./data";
import styles from "./figures.module.css";

const NBSP = String.fromCharCode(160);

const CONTROLS: {
  name: string;
  cells: [question: string, who: string, what: ReactNode, span: string];
}[] = [
  {
    name: "Le lac de baignade",
    cells: [
      "Peut-on s’y baigner sans tomber malade ?",
      "L’agence régionale de santé (ARS), avec des laboratoires agréés.",
      <>
        Deux bactéries{NBSP}: <i lang="la">Escherichia coli</i> et les
        entérocoques intestinaux.
      </>,
      "Au moins quatre prélèvements par été. Le classement porte sur quatre étés.",
    ],
  },
  {
    name: "La rivière",
    cells: [
      "Le milieu vivant est-il en bon état ?",
      "L’agence de l’eau Rhône Méditerranée Corse et l’Office français de la biodiversité, avec des suivis locaux.",
      "Les êtres vivants, la température, l’oxygène, les nutriments, et plusieurs dizaines de substances ou groupes de substances.",
      "Pour l’état écologique, les trois années les plus récentes.",
    ],
  },
  {
    name: "Le robinet",
    cells: [
      "Peut-on la boire tous les jours ?",
      "L’exploitant du réseau, qui surveille, et l’ARS, qui contrôle.",
      "Les deux mêmes bactéries, avec une limite de zéro, et des centaines d’autres paramètres.",
      "De quelques prélèvements par an à plusieurs centaines, selon le nombre d’habitants desservis.",
    ],
  },
];

const ROWS = [
  "La question",
  "Qui contrôle",
  "Ce qu’on mesure",
  "Sur quelle durée",
];

const spaced = (node: ReactNode) =>
  typeof node === "string" ? fr(node) : node;

/** The three controls side by side, stacked on a phone. */
export function Controls() {
  return (
    <div className={styles.controls}>
      {CONTROLS.map((control) => (
        <div key={control.name} className={styles.control}>
          <h3>{control.name}</h3>
          <dl>
            {ROWS.map((row, index) => (
              <div key={row}>
                <dt>{row}</dt>
                <dd>{spaced(control.cells[index])}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

// Top of the scale of the samples chart, a little above the 500 mark.
const SAMPLES_MAX = 550;

/** The six 2026 samples of the lac de Passy, against the two marks. */
export function BathingSamples() {
  const summary = `${ECOLI} pour 100 mL au lac de Passy, site des Îles, en 2026 : ${PASSY_ILES_2026.map(
    (sample) =>
      `${sample.date}, ${sample.below ? "moins de " : ""}${sample.ecoli}${
        sample.grade === "moyen" ? ", prélèvement qualifié de moyen" : ""
      }`,
  ).join(
    " ; ",
  )}. Repères : ${BATHING_MARKS.sample}, au-delà un prélèvement est qualifié de moyen ; ${BATHING_MARKS.excellent}, seuil du classement excellente, jugé sur quatre étés.`;
  const at = (value: number) => ({ "--v": value }) as CSSProperties;

  return (
    <div
      className={styles.samples}
      role="img"
      aria-label={summary}
      style={{ "--max": SAMPLES_MAX } as CSSProperties}
    >
      <div className={styles.row}>
        <span />
        <span className={styles.scale}>
          <b style={at(BATHING_MARKS.sample)}>{BATHING_MARKS.sample}</b>
          <b style={at(BATHING_MARKS.excellent)}>{BATHING_MARKS.excellent}</b>
        </span>
        <span />
      </div>
      {PASSY_ILES_2026.map((sample) => (
        <div key={sample.date} className={styles.row} data-grade={sample.grade}>
          <span>{sample.date}</span>
          <span className={styles.track}>
            <i style={at(sample.ecoli)} />
            <span className={styles.mark} style={at(BATHING_MARKS.sample)} />
            <span className={styles.mark} style={at(BATHING_MARKS.excellent)} />
          </span>
          <b>
            {sample.below ? `<${NBSP}` : ""}
            {sample.ecoli}
          </b>
        </div>
      ))}
    </div>
  );
}

/** The six stations assessed in 2026: one line each, two verdicts. */
export function RiverStates() {
  const downgraders = [
    ...new Set(
      RIVER_STATES_2026.flatMap((station) => station.downgrader ?? []),
    ),
  ];
  return (
    <table
      className={styles.states}
      aria-label="État des six points de rivière évalués en 2026"
    >
      <thead>
        <tr>
          <th scope="col">Point de mesure</th>
          <th scope="col">État écologique</th>
          <th scope="col">État chimique</th>
        </tr>
      </thead>
      <tbody>
        {RIVER_STATES_2026.map((station) => (
          <tr key={station.code}>
            <th scope="row">
              {station.river}
              <small>{station.place}</small>
            </th>
            <td data-level={station.ecological}>
              <span>
                {station.potential
                  ? `potentiel ${station.ecological}`
                  : station.ecological}
              </span>
            </td>
            <td data-level={station.chemical === "bon" ? "bon" : "non"}>
              <span>{station.chemical}</span>
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={3}>
            {fr(
              `Substance en cause quand le bon état chimique n’est pas atteint : ${downgraders.join(", ")}.`,
            )}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

/** The 42 networks, by the conclusion of their latest published sample. */
export function NetworksBar() {
  const { total, compliant, referenceOnly, limitExceeded } = NETWORKS_LATEST;
  const parts = [
    {
      key: "ok",
      count: compliant,
      label: "respectent toutes les limites et toutes les références",
    },
    {
      key: "ref",
      count: referenceOnly,
      label:
        "respectent toutes les limites, mais s’écartent d’une référence de qualité",
    },
    {
      key: "lim",
      count: limitExceeded,
      label: "dépassent une limite de qualité, pour des bactéries",
    },
  ];
  return (
    <div className={styles.networks}>
      <div
        className={styles.stack}
        role="img"
        aria-label={`Répartition des ${total} réseaux d’eau potable selon leur dernier prélèvement publié`}
      >
        {parts.map((part) => (
          <i
            key={part.key}
            data-k={part.key}
            style={{ flexGrow: part.count }}
          />
        ))}
      </div>
      <ul>
        {parts.map((part) => (
          <li key={part.key}>
            <i data-k={part.key} aria-hidden="true" />
            <b>{part.count}</b>
            <span>{part.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
