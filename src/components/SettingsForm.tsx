"use client";

import { FormEvent, useState } from "react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  bio: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  bio: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (values.name.trim().length > 80) {
    errors.name = "Name must be 80 characters or fewer.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  } else if (values.email.trim().length > 120) {
    errors.email = "Email must be 120 characters or fewer.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone is required.";
  } else if (values.phone.trim().length < 7) {
    errors.phone = "Phone must be at least 7 characters.";
  } else if (values.phone.trim().length > 25) {
    errors.phone = "Phone must be 25 characters or fewer.";
  }

  if (values.bio.length > 500) {
    errors.bio = "Bio must be 500 characters or fewer.";
  }

  return errors;
}

export default function SettingsForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "saving" | "success" | "error"
  >("idle");

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));

    if (status !== "idle") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "saving") {
      return;
    }

    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("saving");

    try {
      // Simulate a save request.
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full space-y-6"
      aria-describedby="form-status"
    >
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-zinc-900 dark:text-zinc-100"
        >
          Name
        </label>

        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
        />

        {errors.name && (
          <p id="name-error" role="alert" className="mt-2 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-zinc-900 dark:text-zinc-100"
        >
          Email
        </label>

        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={(event) => updateField("email", event.target.value)}
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
        />

        {errors.email && (
          <p
            id="email-error"
            role="alert"
            className="mt-2 text-sm text-red-600"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="phone"
          className="mb-2 block text-sm font-medium text-zinc-900 dark:text-zinc-100"
        >
          Phone
        </label>

        <input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
        />

        {errors.phone && (
          <p
            id="phone-error"
            role="alert"
            className="mt-2 text-sm text-red-600"
          >
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="bio"
          className="mb-2 block text-sm font-medium text-zinc-900 dark:text-zinc-100"
        >
          Bio
        </label>

        <textarea
          id="bio"
          name="bio"
          value={values.bio}
          maxLength={500}
          onChange={(event) => updateField("bio", event.target.value)}
          aria-invalid={Boolean(errors.bio)}
          aria-describedby="bio-counter"
          className="min-h-32 w-full resize-y rounded-lg border border-zinc-300 px-4 py-3 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
        />

        <div className="mt-2 flex justify-between gap-4">
          {errors.bio ? (
            <p role="alert" className="text-sm text-red-600">
              {errors.bio}
            </p>
          ) : (
            <span />
          )}

          <span
            id="bio-counter"
            className="text-sm text-zinc-500"
            aria-live="polite"
          >
            {values.bio.length}/500
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "saving"}
          aria-busy={status === "saving"}
          className="rounded-lg bg-black px-5 py-3 font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          {status === "saving" ? "Saving..." : "Save changes"}
        </button>

        <p
          id="form-status"
          role="status"
          aria-live="polite"
          className={`text-sm ${
            status === "success"
              ? "text-green-600"
              : status === "error"
                ? "text-red-600"
                : "text-zinc-500"
          }`}
        >
          {status === "success"
            ? "Settings saved successfully."
            : status === "error"
              ? "Unable to save settings. Please try again."
              : ""}
        </p>
      </div>
    </form>
  );
}