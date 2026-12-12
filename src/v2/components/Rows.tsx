import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cx } from "@/v2/cx";
import { fr } from "@/v2/lib/typo";

export interface Row {
  key: string;
  date: string;
  /** YYYY-MM-DD */
  iso: string;
  title: string;
  description?: string | null;
  /** A row without a destination is plain text. */
  href: string | null;
  external?: boolean;
}

/** A dated list: news, or past events. */
export function Rows({ items }: { items: Row[] }) {
  return (
    <ul>
      {items.map((item) => {
        const content = (
          <>
            <time dateTime={item.iso}>{item.date}</time>
            <div>
              <h3>{fr(item.title)}</h3>
              {item.description && <p>{fr(item.description)}</p>}
            </div>
            {item.href && (
              <ArrowRight className={cx("ico")} size={20} aria-hidden="true" />
            )}
          </>
        );

        return (
          <li key={item.key}>
            {!item.href ? (
              <div className={cx("news__row")}>{content}</div>
            ) : item.external ? (
              <a
                href={item.href}
                className={cx("news__row")}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content}
              </a>
            ) : (
              <Link href={item.href} className={cx("news__row")}>
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
