"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { cx } from "@/v2/cx";
import { ROUTES, SECONDARY, TABS, type Tab } from "@/v2/nav";
import { Backdrop, Logo, PHOTOS, themePhoto, tilt } from "./ui";

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > 60;
const notScrolled = () => false;

// Panels are a desktop pattern: below this width the menu button takes over.
// Same width as the tablet breakpoint in v2.module.css.
const hasRoomForPanels = () =>
  window.matchMedia("(min-width: 1081px)").matches;

const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export default function Header() {
  const pathname = usePathname();
  const solid = useSyncExternalStore(
    subscribeToScroll,
    isScrolled,
    notScrolled,
  );
  const [openTab, setOpenTab] = useState<Tab["id"] | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  // The atlas and the inventory map have no photo to sit on.
  const plain = pathname === ROUTES.atlas || pathname === ROUTES.carte;
  const panel = TABS.find((tab) => tab.id === openTab);
  const closePanel = () => setOpenTab(null);

  useEffect(() => {
    if (!openTab) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenTab(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openTab]);

  // The page behind the full-screen menu must not scroll.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const openMenu = () => {
    menu.current?.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => menu.current?.close();

  return (
    <header
      className={cx(
        "top type",
        solid && "is-solid",
        panel && "is-open",
        plain && "is-plain",
      )}
      onMouseLeave={closePanel}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closePanel();
      }}
    >
      <div className={cx("top__in")}>
        <Logo white={!(solid || panel || plain)} />
        <nav aria-label="Navigation principale" className={cx("top__nav")}>
          <div className={cx("util")}>
            {SECONDARY.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={
                  isCurrent(pathname, link.href) ? "page" : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className={cx("tabs")}>
            {TABS.map((tab) => (
              <Link
                key={tab.id}
                href={tab.href}
                className={cx("tab", tab.id === "soutenir" && "cta")}
                aria-expanded={openTab === tab.id}
                aria-controls="v2-panel"
                aria-current={
                  isCurrent(pathname, tab.href) ? "page" : undefined
                }
                onMouseEnter={() => hasRoomForPanels() && setOpenTab(tab.id)}
                onFocus={() => hasRoomForPanels() && setOpenTab(tab.id)}
                onClick={closePanel}
              >
                {tab.label}
                <ChevronDown
                  className={cx("ico")}
                  size={15}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </nav>
        <button
          type="button"
          className={cx("burger")}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls="v2-menu"
          onClick={openMenu}
        >
          <Menu className={cx("ico")} size={18} aria-hidden="true" /> Menu
        </button>
      </div>

      <div className={cx("mega")} id="v2-panel" hidden={!panel}>
        {panel && <Panel tab={panel} onNavigate={closePanel} />}
      </div>

      <dialog
        ref={menu}
        id="v2-menu"
        className={cx("amenu type")}
        data-t="air"
        aria-label="Menu"
        onClose={() => setMenuOpen(false)}
      >
        <Backdrop src={PHOTOS.air} tone="menu" sizes="100vw" />
        <div className={cx("amenu__top")}>
          <Logo white onClick={closeMenu} />
          <button type="button" className={cx("amenu__x")} onClick={closeMenu}>
            <X className={cx("ico")} size={18} aria-hidden="true" /> Fermer
          </button>
        </div>
        <nav
          aria-label="Navigation principale"
          className={cx("stack amenu__nav")}
        >
          {TABS.map((tab, index) => (
            <Link
              key={tab.id}
              href={tab.href}
              className={cx(
                "lab lab--serif",
                index === 1 && "lab--pale",
                index === 3 && "lab--white",
              )}
              aria-current={isCurrent(pathname, tab.href) ? "page" : undefined}
              onClick={closeMenu}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        <hr className={cx("dots")} />
        <p className={cx("amenu__2")}>
          {SECONDARY.map((link) => (
            <Link key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </Link>
          ))}
        </p>
      </dialog>
    </header>
  );
}

function Panel({ tab, onNavigate }: { tab: Tab; onNavigate: () => void }) {
  return (
    <div className={cx("mega__in")} data-t={tab.theme}>
      <div className={cx("mega__lead")}>
        <span className={cx("lab lab--serif")} style={tilt(-2)}>
          {tab.label}
        </span>
        <p className={cx("mega__q")}>{tab.question}</p>
        <p className={cx("mega__d")}>{tab.description}</p>
        <Link href={tab.href} className={cx("btn")} onClick={onNavigate}>
          {tab.cta}{" "}
          <ArrowRight className={cx("ico")} size={18} aria-hidden="true" />
        </Link>
      </div>
      <ul className={cx("mega__links")}>
        {tab.links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} onClick={onNavigate}>
              <b>{link.label}</b>
              {link.detail && <span>{link.detail}</span>}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={tab.feature.href}
        className={cx("mega__feat")}
        onClick={onNavigate}
      >
        <Backdrop src={themePhoto(tab.theme)} tone="feat" sizes="340px" />
        <span className={cx("lab lab--caps lab--white")} style={tilt(-2.5)}>
          {tab.feature.kicker}
        </span>
        <b>{tab.feature.title}</b>
        <span className={cx("mega__go")}>
          {tab.feature.cta ?? "Ouvrir"}{" "}
          <ArrowRight className={cx("ico")} size={16} aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
