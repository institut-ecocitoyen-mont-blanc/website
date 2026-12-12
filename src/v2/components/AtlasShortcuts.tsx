"use client";

import type { MouseEvent } from "react";
import { Droplet, MapPin, Wind } from "lucide-react";
import { useAtlasUrlState } from "@/atlas/components/useAtlasUrlState";
import { cx } from "@/v2/cx";
import { ATLAS_PRESETS, atlasHref } from "@/v2/nav";

const SHORTCUTS = [
  { label: "L’air", icon: Wind, layers: ATLAS_PRESETS.air },
  { label: "L’eau", icon: Droplet, layers: ATLAS_PRESETS.eau },
  {
    label: "Les sources potentielles",
    icon: MapPin,
    layers: ATLAS_PRESETS.sources,
  },
] as const;

/** Layer presets above the atlas. They switch layers in place, like its own checkboxes. */
export default function AtlasShortcuts() {
  const { layers, setLayers } = useAtlasUrlState();
  const selection = layers.join(",");

  return (
    <p className={cx("atl__short")}>
      <b>Raccourcis</b>
      {SHORTCUTS.map(({ label, icon: Icon, layers: preset }) => {
        const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
          // Leave new-tab and new-window clicks to the browser.
          if (
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          )
            return;
          event.preventDefault();
          setLayers(preset);
        };
        return (
          <a
            key={label}
            href={atlasHref(preset)}
            aria-current={selection === preset.join(",") ? "true" : undefined}
            onClick={onClick}
          >
            <Icon className={cx("ico")} size={17} aria-hidden="true" /> {label}
          </a>
        );
      })}
    </p>
  );
}
