import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import { cx } from "@/v2/cx";
import { getPartners } from "@/v2/lib/content";
import { CURRENT_SITE, EXTERNAL, PAGES, ROUTES, SOCIALS, TABS } from "@/v2/nav";
import { Logo } from "./ui";

const SOCIAL_ICONS = {
  Facebook,
  Instagram,
  YouTube: Youtube,
  LinkedIn: Linkedin,
} as const;

const INSTITUTE_LINKS = [
  { label: "Qui sommes-nous", href: ROUTES.institut },
  { label: "Agenda", href: ROUTES.agenda },
  { label: "Actualités", href: ROUTES.actualites },
  { label: "Tous nos travaux", href: ROUTES.projets },
];

// Files, not pages: plain links, so the router does not try to prefetch them.
const DOCUMENTS = [
  { label: "Charte", href: PAGES.charte },
  { label: "Règlement intérieur", href: PAGES.reglement },
];

export default async function Footer() {
  const partners = await getPartners();

  return (
    <footer className={cx("foot type")}>
      <div className={cx("wrap")}>
        <div className={cx("foot__grid")}>
          <div>
            <Logo white />
            <p className={cx("foot__tag")}>
              Avec les citoyens pour leur santé.
            </p>
            <p className={cx("foot__social")}>
              {SOCIALS.map((social) => {
                const Icon = SOCIAL_ICONS[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon size={22} aria-hidden="true" />
                    <span className={cx("sr")}>{social.label}</span>
                  </a>
                );
              })}
            </p>
          </div>
          {TABS.map((tab) => (
            <nav key={tab.id} aria-label={tab.label}>
              <h3>
                <Link href={tab.href}>{tab.label}</Link>
              </h3>
              <ul>
                {tab.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={cx("foot__news")}>
          <div id="lettre-d-information" className={cx("anchor")}>
            <h3>Lettre d’information</h3>
            <p>Les rendez-vous et les résultats de l’Institut, par e-mail.</p>
            <a href={EXTERNAL.lettre} className={cx("foot__cta")}>
              <Mail className={cx("ico")} size={16} aria-hidden="true" />
              S’inscrire par e-mail
            </a>
          </div>
          <nav aria-label="L’Institut">
            <h3>L’Institut</h3>
            <ul className={cx("foot__cols")}>
              {INSTITUTE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
              {DOCUMENTS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {partners.length > 0 && (
          <div className={cx("foot__partners")}>
            <h3>Avec le soutien de</h3>
            <ul className={cx("foot__logos")}>
              {partners.map((partner) => (
                <li key={partner.title} className={cx("foot__logo")}>
                  <a
                    href={partner.lien}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src={partner.image || "/logo.png"}
                      alt={partner.title}
                      width={120}
                      height={60}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className={cx("foot__legal")}>
          <span>
            Aperçu de la nouvelle version du site.{" "}
            <Link href={CURRENT_SITE}>Revenir au site actuel</Link>
          </span>
          <span>
            <Link href={ROUTES.mentions}>Mentions légales</Link> ·{" "}
            <Link href={ROUTES.confidentialite}>Confidentialité</Link>
          </span>
        </p>
      </div>
    </footer>
  );
}
