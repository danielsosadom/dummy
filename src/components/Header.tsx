import { DollarSign, Menu } from "lucide-react";
import Button from "./Button.tsx";
import * as React from "react";

type HeaderProps = {
  children?: React.ReactNode;
};

export default function Header({ children }: HeaderProps) {
  return (
    <header
      className={
        "bg-bg flex justify-between items-center p-2 sm:px-6 sm:py-3 w-full mb-10"
      }
    >
      <section className={"flex flex-start items-center gap-4"}>
        <Menu className={"inline-block md:hidden w-7.5 h-7.5 text-text"} />
        <div className={"flex items-center justify-center gap-3"}>
          <DollarSign className={"hidden sm:block text-orange-600 w-5 h-5"} />
          <h2
            className={
              "text-text text-base md:text-xl text-start font-medium font-roboto cursor-default pr-5"
            }
          >
            Finance{" "}
            <span className={"text-orange-600 sm:text-text"}>Center</span>
          </h2>
        </div>
      </section>

      {children}

      <div className={"flex items-center justify-around gap-2 sm:gap-6"}>
        <Button>Sign Up</Button>
        <Button>Sign In</Button>
      </div>
    </header>
  );
}
