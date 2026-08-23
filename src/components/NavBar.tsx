import * as React from "react";

export type NavBarLinks = {
  label: string;
  href: string;
};

type NavBarProps = {
  className?: string;
  links: NavBarLinks[];
};

export default function NavBar({ className, links }: NavBarProps) {
  return (
    <div className={`flex flex-center items-center gap-3 ${className}`}>
      {links.map((link) => (
        <NavLink href={link.href}>{link.label}</NavLink>
      ))}
    </div>
  );
}

type NavLinkProps = {
  href: string;
  children?: React.ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
  return (
    <a
      href={href}
      className={
        "relative flex-1 text-base text-text-muted text-center after:absolute after:-bottom-0.5 after:left-0 after:w-full after:h-[1px] after:rounded-sm after:bg-orange-500 after:opacity-0 after:transition-opacity hover:after:opacity-100"
      }
    >
      {children}
    </a>
  );
}
