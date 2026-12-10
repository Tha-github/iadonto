"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ClinicSorrisoSite } from "@/components/clinic-sorriso-site";
import { Icon } from "@/components/icon";

function getFocusable(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((element) => element.getClientRects().length > 0);
}

export function DentistDemoModal({ preview, action }: { preview: ReactNode; action: ReactNode }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousScrollRef = useRef(0);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const previousScroll = previousScrollRef.current;
    const previousOverflow = document.body.style.overflow;
    const backgroundElements = [...document.body.children].filter((element) => !element.classList.contains("demo-modal__backdrop"));
    const backgroundState = backgroundElements.map((element) => ({ element, inert: element.hasAttribute("inert"), ariaHidden: element.getAttribute("aria-hidden") }));
    document.body.style.overflow = "hidden";
    backgroundElements.forEach((element) => { element.setAttribute("inert", ""); element.setAttribute("aria-hidden", "true"); });
    requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); return; }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = getFocusable(dialogRef.current);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      backgroundState.forEach(({ element, inert, ariaHidden }) => {
        if (inert) element.setAttribute("inert", ""); else element.removeAttribute("inert");
        if (ariaHidden === null) element.removeAttribute("aria-hidden"); else element.setAttribute("aria-hidden", ariaHidden);
      });
      window.scrollTo(0, previousScroll);
      requestAnimationFrame(() => (previous ?? triggerRef.current)?.focus({ preventScroll: true }));
    };
  }, [open]);

  const triggerProps = {
    type: "button" as const,
    "aria-haspopup": "dialog" as const,
    onPointerDown: () => { previousScrollRef.current = window.scrollY; },
    onKeyDown: (event: ReactKeyboardEvent) => { if (event.key === "Enter" || event.key === " ") previousScrollRef.current = window.scrollY; },
    onClick: () => setOpen(true),
  };

  return (
    <>
      <figure className="dentist-browser">
        {preview}
        <button {...triggerProps} className="dentist-browser__open" aria-label="Abrir o site de exemplo da Clínica Sorriso" />
      </figure>
      <div className="dentist-example__actions">
        {action}
        <button ref={triggerRef} className="button button--primary dentist-demo-trigger" {...triggerProps}>
          Ver exemplo
          <span className="button__icon" aria-hidden="true"><Icon name="diagonal" /></span>
        </button>
      </div>
      {open && typeof document !== "undefined" && createPortal(
        <div className="demo-modal__backdrop">
          <div ref={dialogRef} className="demo-modal" role="dialog" aria-modal="true" aria-labelledby="demo-modal-title">
            <div className="demo-modal__frame">
              <div className="demo-modal__chrome"><span className="demo-modal__window" aria-hidden="true"><i /><i /><i /></span><span className="demo-modal__address" id="demo-modal-title">Clínica Sorriso · site demonstrativo</span><span className="demo-modal__hint">Exemplo ilustrativo</span></div>
              <div className="demo-modal__viewport"><ClinicSorrisoSite /></div>
            </div>
            <button ref={closeRef} className="demo-modal__close" type="button" onClick={() => setOpen(false)} aria-label="Fechar site demonstrativo"><Icon name="close" /></button>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
