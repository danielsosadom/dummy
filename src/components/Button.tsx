import * as React from "react";

type ButtonProps = {
  children: React.ReactNode;
  type?: "submit" | "button";
  onClick?: () => void;
  className?: string;
};

export default function Button({
  type = "button",
  children,
  onClick,
  className,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`block font-roboto text-sm text-center p-1 sm:px-3 sm:py-2 bg-bg-light text-text rounded-md font-medium cursor-pointer hover:shadow-md hover:shadow-orange-400 hover:shadow-sm hover:text-orange-400  focus:outline focus:outline-orange-400 ${className}`}
    >
      {children}
    </button>
  );
}
