import * as React from "react";
import { useState } from "react";
import Button from "./Button.tsx";

export type FormInput = {
  id: number;
  name: string;
  type: string;
  label: string;
  placeholder: string;
};

type FormProps = {
  inputs: FormInput[];
};

export default function Form({ inputs }: FormProps) {
  const initialValues: Record<string, string> = {};
  for (const obj of inputs) {
    initialValues[obj.name] = "";
  }

  const [values, setValues] = useState(initialValues);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(values);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => setValues({ ...values, [e.target.name]: e.target.value });

  return (
    <form
      onSubmit={handleSubmit}
      autoComplete={"off"}
      className={
        "w-full max-w-[400px] mx-auto flex flex-col justify-center items-stretch p-4 sm:p-6 md:p-7.5 rounded-[3px] gap-4 bg-bg"
      }
    >
      <h2 className={"block text-text font-medium text-2xl text-start"}>
        Sign Up with Us
      </h2>
      {inputs.map((input) => (
        <FormInput
          key={input.id}
          name={input.name}
          label={input.label}
          type={input.type}
          placeholder={input.placeholder}
          onChange={handleChange}
        />
      ))}
      <Button className={"mt-2"} type={"submit"}>
        Sign Up
      </Button>
    </form>
  );
}

type FormInputProps = {
  name: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
  label: string;
  placeholder: string;
  type: string;
};

export function FormInput({
  label,
  onChange,
  name,
  placeholder,
  type,
}: FormInputProps) {
  return (
    <div
      className={
        "text-text text-base flex flex-col justify-center items-stretch gap-2"
      }
    >
      <label className={""}>{label}</label>
      <input
        name={name}
        id={name}
        type={type}
        autoComplete={"off"}
        onChange={onChange}
        placeholder={placeholder}
        className={`bg-bg-light text-muted text-sm p-2 rounded-md focus:outline-1 focus:outline-orange-400 ${type === "date" && "[&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:scheme-dark"}`}
      />
    </div>
  );
}
