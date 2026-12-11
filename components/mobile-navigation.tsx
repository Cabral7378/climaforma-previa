"use client";

import { navigation } from "../data/site";
import { Icon } from "./graphics";

export function MobileNavigation() {
  return (
    <details className="mobile-navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && event.currentTarget.open) {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary aria-label="Menu principal">
        <Icon className="menu-open" name="menu" />
        <Icon className="menu-close" name="close" />
      </summary>
      <nav aria-label="Principal" className="mobile-links">
        {navigation.map(({ href, label }) => (
          <a key={href} href={href} onClick={(event) => {
            const menu = event.currentTarget.closest("details");
            if (menu) menu.open = false;
          }}>{label}</a>
        ))}
      </nav>
    </details>
  );
}
