"use client";

import { FormEvent, useMemo, useState } from "react";

import { FileUpload } from "@/components/FileUpload";
import { FormInput } from "@/components/FormInput";

const QUESTION_FIELDS = [
  {
    label: "Question 1",
    name: "question1",
    placeholder: "Tell us anything you'd normally capture in Google Forms.",
  },
  {
    label: "Question 2",
    name: "question2",
    placeholder: "Share extra context, requirements, or preferences.",
  },
] as const;

interface MessageState {
  type: "success" | "error";
  text: string;
}

export default function FormPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<MessageState | null>(null);

  const questionNames = useMemo(
    () => QUESTION_FIELDS.map((field) => field.name),
    [],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      setLoading(true);

      const uploadedUrls = await uploadFiles(files);

      const answers = questionNames.reduce<Record<string, string>>(
        (acc, key) => {
          acc[key] = String(formData.get(key) ?? "");
          return acc;
        },
        {},
      );

      const payload = {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        answers,
        files: uploadedUrls,
      };

      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const json = await response.json();
        throw new Error(json.error ?? "Failed to submit form.");
      }

      form.reset();
      setFiles([]);
      setMessage({ type: "success", text: "Form submitted successfully!" });
    } catch (error) {
      const description =
        error instanceof Error ? error.message : "Something went wrong.";
      setMessage({ type: "error", text: description });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-2xl space-y-8 bg-slate-50 px-4 py-12 sm:px-8">
      <header className="space-y-3 text-center sm:text-left">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Google Forms Alternative
        </p>
        <h1 className="text-4xl font-bold text-slate-900">
          Submit your information
        </h1>
        <p className="text-sm text-slate-600">
          Upload files, answer questions, and send your submission securely
          through Supabase-backed APIs.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            label="Full name"
            name="name"
            placeholder="Jane Doe"
            required
          />
          <FormInput
            label="Email"
            name="email"
            placeholder="janedoe@email.com"
            type="email"
            required
          />
          <FormInput
            label="Phone"
            name="phone"
            placeholder="+1 (555) 555-1234"
          />
        </div>

        {QUESTION_FIELDS.map((field) => (
          <FormInput
            key={field.name}
            label={field.label}
            name={field.name}
            placeholder={field.placeholder}
            textarea
            rows={4}
          />
        ))}

        <FileUpload files={files} onFilesChange={setFiles} />

        {message && (
          <p
            className={`text-sm font-medium ${
              message.type === "success" ? "text-green-600" : "text-red-600"
            }`}
          >
            {message.text}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? "Uploading..." : "Submit response"}
        </button>
      </form>
    </main>
  );
}

async function uploadFiles(files: File[]): Promise<string[]> {
  if (!files.length) return [];

  const uploads = files.map(async (file) => {
    const body = new FormData();
    body.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body,
    });

    const json = await response.json();

    if (!response.ok) {
      throw new Error(json.error ?? "Failed to upload files.");
    }

    return String(json.url);
  });

  return Promise.all(uploads);
}
