import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileText,
  Handshake,
  HeartPulse,
  Mail,
  MapPin,
  Microscope,
  School,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { CrossLink, PageHero, Prose, labelProps } from "@/v2/components/ui";
import { cx } from "@/v2/cx";
import { getAbout } from "@/v2/lib/cms";
import { COLLEGES, MEMBER_DUTIES, type CollegeId } from "@/v2/lib/colleges";
import { getPartners } from "@/v2/lib/content";
import { PAGES, ROUTES, SOCIALS } from "@/v2/nav";

export const metadata: Metadata = {
  title: "L’Institut",
  description:
    "L’Institut écocitoyen du Pays du Mont-Blanc : son histoire, ses sept collèges, ses partenaires et comment le contacter.",
};

const COLLEGE_ICONS: Record<CollegeId, LucideIcon> = {
  habitants: Users,
  scientifiques: Microscope,
  jeunes: School,
  sante: HeartPulse,
  experts: Wrench,
  entreprises: Building2,
  associations: Handshake,
};

const CONTACT = "contact@institut-ecocitoyen-pmb.fr";

export default async function V2Institut() {
  const [{ history, call }, partners] = await Promise.all([
    getAbout(),
    getPartners(),
  ]);

  return (
    <main id="contenu" tabIndex={-1} className={cx("type")}>
      <PageHero
        theme="air"
        photo="valley"
        title="L’Institut"
        subtitle="Une association de recherche citoyenne"
        lead="Créé en 2023 au Pays du Mont-Blanc, l’Institut étudie les pollutions et leurs effets sur la santé, avec les habitants."
      />

      {history && (
        <section className={cx("pg")}>
          <div className={cx("wrap doc")}>
            <aside className={cx("doc__side")} data-t="air">
              <div className={cx("info")}>
                <h2>En bref</h2>
                <dl>
                  <dt>Statut</dt>
                  <dd>Association loi 1901</dd>
                  <dt>Création</dt>
                  <dd>Octobre 2023</dd>
                  <dt>Siège</dt>
                  <dd>Passy, Haute-Savoie</dd>
                  <dt>Gouvernance</dt>
                  <dd>Sept collèges</dd>
                </dl>
              </div>
            </aside>
            <div className={cx("doc__body")}>
              <h2
                className={cx("lab lab--serif doc__h")}
                data-t="air"
                {...labelProps(-1.6)}
              >
                Notre histoire
              </h2>
              <Prose html={history} />
            </div>
          </div>
        </section>
      )}

      <section id="colleges" className={cx("pg pg--tint anchor")} data-t="air">
        <div className={cx("wrap")}>
          <div className={cx("pg__h")}>
            <h2 className={cx("lab lab--serif")} {...labelProps(1.2)}>
              Sept collèges
            </h2>
            <p>
              Chaque collège porte une voix du territoire. Ensemble, ils
              transforment les préoccupations locales en études, en actions et
              en informations partagées.
            </p>
          </div>
          <ul className={cx("colls")}>
            {COLLEGES.map((college) => {
              const Icon = COLLEGE_ICONS[college.id];
              return (
                <li key={college.id} className={cx("coll")}>
                  <h3>
                    <span className={cx("coll__i")}>
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    {college.title}
                  </h3>
                  <p className={cx("coll__chips")}>
                    <span className={cx("chip", !college.votes && "off")}>
                      {college.votes ? "Droit de vote" : "Sans droit de vote"}
                    </span>
                    <span className={cx("chip off")}>
                      Mandat de {college.years} ans
                    </span>
                  </p>
                  <ul>
                    {college.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <div className={cx("duties")}>
            <h3>Ce que chaque membre s’engage à faire</h3>
            <ul>
              {MEMBER_DUTIES.map((duty) => (
                <li key={duty}>{duty}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {partners.length > 0 && (
        <section className={cx("pg")}>
          <div className={cx("wrap")}>
            <div className={cx("pg__h")}>
              <h2
                className={cx("lab lab--serif lab--pale")}
                data-t="air"
                {...labelProps(-1.2)}
              >
                Nos partenaires
              </h2>
            </div>
            <ul className={cx("partners")}>
              {partners.map((partner) => (
                <li key={partner.title}>
                  <a
                    href={partner.lien}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className={cx("partners__logo")}>
                      <Image
                        src={partner.image || "/logo.png"}
                        alt=""
                        width={160}
                        height={80}
                      />
                    </span>
                    {partner.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="contact" className={cx("pg pg--tint anchor")} data-t="air">
        <div className={cx("wrap")}>
          <div className={cx("two")}>
            <div>
              <h2>Nous contacter</h2>
              <ul className={cx("contact")}>
                <li>
                  <Mail className={cx("ico")} size={20} aria-hidden="true" />
                  <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
                </li>
                <li>
                  <MapPin className={cx("ico")} size={20} aria-hidden="true" />
                  <span>
                    648 rue des Prés Caton
                    <br />
                    74190 Passy
                  </span>
                </li>
              </ul>
              <p className={cx("tags")}>
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                  </a>
                ))}
              </p>
              <Link href={PAGES.permanence} className={cx("more")}>
                La permanence du mercredi
                <ArrowRight
                  className={cx("ico")}
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div>
              <h2>Nos textes</h2>
              <p>
                La charte et le règlement intérieur disent comment l’association
                fonctionne.
              </p>
              {/* Files, not pages: plain links, so the router does not prefetch them. */}
              <ul className={cx("contact")}>
                <li>
                  <FileText
                    className={cx("ico")}
                    size={20}
                    aria-hidden="true"
                  />
                  <a href={PAGES.charte}>La charte (PDF)</a>
                </li>
                <li>
                  <FileText
                    className={cx("ico")}
                    size={20}
                    aria-hidden="true"
                  />
                  <a href={PAGES.reglement}>Le règlement intérieur (PDF)</a>
                </li>
              </ul>
            </div>
          </div>

          <CrossLink
            text={
              call ??
              "Adhérer, donner ou aider donne à l’Institut les moyens de chercher."
            }
            label="Soutenir l’Institut"
            href={ROUTES.soutenir}
          />
        </div>
      </section>
    </main>
  );
}
