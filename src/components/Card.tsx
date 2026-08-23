import * as React from "react";

type CardProps = {
  children?: React.ReactNode;
  className?: string;
};

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={`bg-bg flex flex-col justify-around items-start gap-4 px-6 py-4 rounded-md ${className}`}
    >
      {children}
    </div>
  );
}

type CardHeaderProps = {
  children: string;
};

export function CardHeader({ children }: CardHeaderProps) {
  return (
    <h2 className={"text-text text-xl text-start font-medium"}>{children}</h2>
  );
}

type CardContentProps = {
  children: string;
};

export function CardContent({ children }: CardContentProps) {
  return <p className={"text-text-muted text-base"}>{children}</p>;
}
