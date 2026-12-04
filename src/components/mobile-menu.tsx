"use client";

import { useRef, type ReactNode } from "react";
import { Icon } from "./icon";

export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  return (
    <details
      ref={menu}
      className="mobile-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          trigger.current?.focus();
        }
      }}
      onClick={(event) => {
        if (!(event.target instanceof Element) || !menu.current || !event.target.closest("a")) return;
        menu.current.open = false;
      }}
    >
      <summary ref={trigger} className="button button--icon" aria-label="Menu de navegação">
        <Icon name="menu" className="mobile-menu__open" />
        <Icon name="close" className="mobile-menu__close" />
      </summary>
      <div className="mobile-menu__panel">{children}</div>
    </details>
  );
}
