import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Poster } from "@/v2/components/Poster";
import { Rows } from "@/v2/components/Rows";
import { PageHero, tilt } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { getAgenda, type AgendaEvent } from "@/v2/lib/content";
import { PAGES } from "@/v2/nav";

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Les prochains rendez-vous de l’Institut écocitoyen du Pays du Mont-Blanc : conférences, formations et permanences.",
};

const POSTER_TILTS = [-1.2, 0.8, -0.6];
const LABEL_TILTS = [-2, 1.5];

const isMardi = (event: AgendaEvent) => event.series !== null;

const eventDetails = (event: AgendaEvent) =>
  [event.time && `À ${event.time}`, event.place].filter(Boolean).join(" · ");

export default function V2Agenda() {
  const { upcoming, past } = getAgenda();
  const latest = past.slice(0, 3);
  const older = past.slice(3);

  // Recurring meetings, as announced in the two pages they link to.
  const recurring = [
    {
      when: "Chaque mercredi",
      title: "Permanence de l’Institut",
      text: "De 10h à 17h au local Pep’s, 21 avenue Joseph Thoret à Passy. Horaires modulables selon vos demandes.",
      href: PAGES.permanence,
    },
    // A dated conference replaces this row as soon as it is in the CMS.
    ...(upcoming.some(isMardi)
      ? []
      : [
          {
            when: "Premier mardi du mois",
            title: "Les Mardis de l’Institut",
            text: "Un cycle de conférences mensuelles sur la qualité de l’air et les pollutions, au Mountain Store de Passy. Gratuit, sans inscription.",
            href: PAGES.mardis,
          },
        ]),
  ];

  return (
    <main className={cx("type")}>
      <PageHero
        theme="air"
        title="Agenda"
        subtitle="Conférences, formations, permanences"
        lead="Les Mardis de l’Institut, les formations et la permanence du mercredi."
      />

      <section className={cx("pg")}>
        <div className={cx("wrap")}>
          <div className={cx("pg__h")}>
            <h2
              className={cx("lab lab--serif")}
              data-t="air"
              style={tilt(-1.6)}
            >
              À venir
            </h2>
          </div>
          <ul className={cx("upc")} data-t="air">
            {upcoming.map((event, index) => (
              <li key={event.slug}>
                <span
                  className={cx(
                    "lab lab--caps",
                    index % 2 === 1 && "lab--pale",
                  )}
                  style={tilt(LABEL_TILTS[index % 2])}
                >
                  {event.day}
                </span>
                <div>
                  <h3>{event.title}</h3>
                  {eventDetails(event) && <p>{eventDetails(event)}</p>}
                </div>
                <Link href={event.href}>
                  En savoir plus
                  <ArrowRight
                    className={cx("ico")}
                    size={16}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
            {recurring.map((item, index) => (
              <li key={item.title}>
                <span
                  className={cx(
                    "lab lab--caps",
                    (upcoming.length + index) % 2 === 1 && "lab--pale",
                  )}
                  style={tilt(LABEL_TILTS[(upcoming.length + index) % 2])}
                >
                  {item.when}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <Link href={item.href}>
                  En savoir plus
                  <ArrowRight
                    className={cx("ico")}
                    size={16}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          {latest.length > 0 && (
            <div className={cx("old")}>
              <h2 className={cx("old__h")}>Derniers rendez-vous</h2>
              <div className={cx("posters")}>
                {latest.map((event, index) => (
                  <Poster
                    key={event.slug}
                    event={event}
                    rotation={POSTER_TILTS[index]}
                  />
                ))}
              </div>
            </div>
          )}

          {older.length > 0 && (
            <div className={cx("old")}>
              <h2 className={cx("old__h")}>Plus anciens</h2>
              <div className={cx("news")}>
                <Rows
                  items={older.map((event) => ({
                    key: event.slug,
                    date: event.date,
                    iso: event.iso,
                    title:
                      event.kind === "Rendez-vous"
                        ? event.title
                        : `${event.kind} : ${event.title}`,
                    description: event.place,
                    href: event.href,
                  }))}
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
