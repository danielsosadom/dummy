import * as React from "react";

type HeroProps = {
  children?: React.ReactNode;
};

export default function Hero({ children }: HeroProps) {
  return (
    <section
      className={
        "flex flex-col max-w-[400px] sm:flex-row sm:max-w-full w-full sm:w-3/4"
      }
      id={"hero-section"}
    >
      <div
        className={
          "h-[300px] sm:flex-1 bg-gradient-to-br from-orange-600 to-bg-light"
        }
      ></div>
      {children}
    </section>
  );
}
