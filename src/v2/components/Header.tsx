"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { cx } from "@/v2/cx";
import { ROUTES, SECONDARY, TABS, type Tab } from "@/v2/nav";
import { Backdrop, labelProps, Logo, PHOTOS, themePhoto } from "./ui";

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > 60;
const notScrolled = () => false;

// Panels are a desktop pattern: below this width the menu button takes over.
// Same width as the tablet breakpoint in v2.module.css.
const hasRoomForPanels = () => window.matchMedia("(min-width: 1081px)").matches;

const within = (path: string, href: string) =>
  path === href || path.startsWith(`${href}/`);

/** How many of a tab's links the mobile menu lists under it. */
const MENU_SHORTCUTS = 2;

const panelId = (id: Tab["id"]) => `v2-panel-${id}`;

export default function Header({
  eventPaths,
}: {
  /** Pages of events: they live under the news address but belong to the agenda. */
  eventPaths: string[];
}) {
  const pathname = usePathname();
  const solid = useSyncExternalStore(
    subscribeToScroll,
    isScrolled,
    notScrolled,
  );
  const [openTab, setOpenTab] = useState<Tab["id"] | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const toggles = useRef<Partial<Record<Tab["id"], HTMLButtonElement | null>>>(
    {},
  );

  // The atlas and the inventory map have no photo to sit on.
  const plain = pathname === ROUTES.atlas || pathname === ROUTES.carte;
  const panel = TABS.find((tab) => tab.id === openTab);
  const closePanel = () => setOpenTab(null);

  // The page itself is "page"; a page under a link's section is "true".
  const where = eventPaths.includes(pathname) ? ROUTES.agenda : pathname;
  const current = (href: string, sections: string[] = []) =>
    pathname === href
      ? "page"
      : [href, ...sections].some((section) => within(where, section))
        ? "true"
        : undefined;

  useEffect(() => {
    if (!openTab) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const toggle = toggles.current[openTab];
      const panelElement = document.getElementById(panelId(openTab));
      // Focus inside the panel would vanish with it: give it back to the toggle.
      if (
        document.activeElement === toggle ||
        panelElement?.contains(document.activeElement)
      ) {
        toggle?.focus();
      }
      setOpenTab(null);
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
      <a href="#contenu" className={cx("skip")}>
        Aller au contenu
      </a>
      <div className={cx("top__in")}>
        <Logo white={!(solid || panel || plain)} />
        <nav aria-label="Navigation principale" className={cx("top__nav")}>
          <div className={cx("util")}>
            {SECONDARY.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          {/* Each panel follows its toggle, so Tab moves from the toggle into
              the panel, then on to the next tab. Hover opens panels for the
              mouse; the keyboard opens them with the toggle. */}
          <div className={cx("tabs")}>
            {TABS.map((tab) => (
              <TabEntry
                key={tab.id}
                tab={tab}
                open={openTab === tab.id}
                current={current(tab.href, tab.sections)}
                toggleRef={(button) => {
                  toggles.current[tab.id] = button;
                }}
                onHover={() => hasRoomForPanels() && setOpenTab(tab.id)}
                onToggle={() =>
                  setOpenTab((open) => (open === tab.id ? null : tab.id))
                }
                onNavigate={closePanel}
              />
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
        <nav aria-label="Navigation principale" className={cx("amenu__nav")}>
          {TABS.map((tab) => (
            <div key={tab.id} className={cx("amenu__tab")} data-t={tab.theme}>
              <Link
                href={tab.href}
                className={cx("lab lab--serif")}
                {...labelProps()}
                aria-current={current(tab.href, tab.sections)}
                onClick={closeMenu}
              >
                {tab.label}
              </Link>
              <ul className={cx("amenu__links")}>
                {tab.links
                  .filter((link) => link.href !== tab.href)
                  .slice(0, MENU_SHORTCUTS)
                  .map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} onClick={closeMenu}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>
        <hr className={cx("dots")} />
        <p className={cx("amenu__2")}>
          {SECONDARY.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
        </p>
      </dialog>
    </header>
  );
}

/** A tab: its page, the toggle of its panel, and the panel. */
function TabEntry({
  tab,
  open,
  current,
  toggleRef,
  onHover,
  onToggle,
  onNavigate,
}: {
  tab: Tab;
  open: boolean;
  current: "page" | "true" | undefined;
  toggleRef: (button: HTMLButtonElement | null) => void;
  onHover: () => void;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <>
      <span
        className={cx(
          "tabg",
          tab.id === "soutenir" && "cta",
          open && "is-open",
        )}
        onMouseEnter={onHover}
      >
        <Link
          href={tab.href}
          className={cx("tab")}
          aria-current={current}
          onClick={onNavigate}
        >
          {tab.label}
        </Link>
        <button
          type="button"
          ref={toggleRef}
          className={cx("tab__more")}
          aria-expanded={open}
          aria-controls={panelId(tab.id)}
          onClick={onToggle}
        >
          <ChevronDown className={cx("ico")} size={15} aria-hidden="true" />
          <span className={cx("sr")}>{tab.label} : sous-menu</span>
        </button>
      </span>
      <div className={cx("mega")} id={panelId(tab.id)} hidden={!open}>
        {open && <Panel tab={tab} onNavigate={onNavigate} />}
      </div>
    </>
  );
}

function Panel({ tab, onNavigate }: { tab: Tab; onNavigate: () => void }) {
  return (
    <div className={cx("mega__in")} data-t={tab.theme}>
      <div className={cx("mega__lead")}>
        <span className={cx("lab lab--serif")} {...labelProps(-2)}>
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
        <span className={cx("lab lab--caps lab--white")} {...labelProps(-2.5)}>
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
