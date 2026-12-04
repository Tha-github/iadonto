import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { withBasePath } from "@/config/site";
import { Icon, type IconName } from "./icon";

type Variant = "primary" | "secondary" | "light" | "icon";

export function Button({ variant = "primary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={`button button--${variant} ${className}`} {...props} />;
}

export function ButtonLink({ variant = "primary", className = "", href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; variant?: Exclude<Variant, "icon"> }) {
  return <a className={`button button--${variant} ${className}`} href={withBasePath(href)} {...props} />;
}

// CTA comercial em pílula: texto e círculo com ícone, como na direção visual aprovada.
export function CtaLink({ href, children, variant = "primary", icon, className = "" }: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light";
  icon?: IconName;
  className?: string;
}) {
  const external = href.startsWith("https://");
  return (
    <a className={`button button--${variant} ${className}`} href={withBasePath(href)}>
      {children}
      <span className="button__icon" aria-hidden="true"><Icon name={icon ?? (external ? "chat" : "arrow")} /></span>
    </a>
  );
}

export function TextLink({ className = "", href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a className={`text-link ${className}`} href={withBasePath(href)} {...props} />;
}

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`container ${className}`} {...props} />;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function BadgeIcon({ name, className = "" }: { name: IconName; className?: string }) {
  return <span className={`badge-icon ${className}`} aria-hidden="true"><Icon name={name} /></span>;
}
