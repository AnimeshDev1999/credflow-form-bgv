"use client";

import { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  textarea?: false;
};

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  name: string;
  textarea: true;
};

type FormInputProps = InputProps | TextAreaProps;

export function FormInput(props: FormInputProps) {
  const { label, name, textarea, ...rest } = props;

  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-slate-800">
      <span>{label}</span>
      {textarea ? (
        <textarea
          name={name}
          className="rounded-md border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          {...(rest as TextAreaProps)}
        />
      ) : (
        <input
          name={name}
          className="rounded-md border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          {...(rest as InputProps)}
        />
      )}
    </label>
  );
}

