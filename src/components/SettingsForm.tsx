"use client";

import { useState, type FormEvent } from "react";
import {
  defaultSettingsValues,
  validateSettingsForm,
  type SettingsFormErrors,
  type SettingsFormValues,
} from "@/lib/settings-schema";
import { Field, TextInput } from "@/components/ui/FormField";

type FormFieldName = keyof SettingsFormValues;

const fieldConfig: {
  name: FormFieldName;
  label: string;
  type: "text" | "email" | "tel" | "password";
  autoComplete: string;
  placeholder: string;
}[] = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    autoComplete: "name",
    placeholder: "Jane Doe",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    autoComplete: "tel",
    placeholder: "1234567890",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    autoComplete: "new-password",
    placeholder: "At least 8 characters",
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    autoComplete: "new-password",
    placeholder: "Re-enter your password",
  },
];

export function SettingsForm() {
  const [values, setValues] = useState<SettingsFormValues>(defaultSettingsValues);
  const [errors, setErrors] = useState<SettingsFormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: FormFieldName) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    setValues((previous) => ({ ...previous, [field]: nextValue }));
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }
      const nextErrors = { ...previous };
      delete nextErrors[field];
      return nextErrors;
    });
    setSubmitStatus("idle");
  };

  const handleBlur = (field: FormFieldName) => () => {
    const { errors: fieldErrors } = validateSettingsForm(values);
    if (fieldErrors[field]) {
      setErrors((previous) => ({ ...previous, [field]: fieldErrors[field] }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitStatus("idle");

    const validation = validateSettingsForm(values);
    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      console.log("Settings saved:", validation.data);
      setSubmitStatus("success");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(defaultSettingsValues);
    setErrors({});
    setSubmitStatus("idle");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-2xl"
      noValidate
      aria-labelledby="settings-form-title"
    >
      <header className="mb-6">
        <h1
          id="settings-form-title"
          className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Settings
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Update your profile information and password.
        </p>
      </header>

      {submitStatus === "success" ? (
        <div
          role="status"
          className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-300"
        >
          Settings saved successfully.
        </div>
      ) : null}

      <fieldset className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <legend className="sr-only">Account settings</legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {fieldConfig.map((field) => {
            const fieldError = errors[field.name];
            const spansFullWidth = field.name === "phone";

            return (
              <div
                key={field.name}
                className={spansFullWidth ? "sm:col-span-2" : undefined}
              >
                <Field
                  id={field.name}
                  label={field.label}
                  error={fieldError}
                >
                  <TextInput
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={values[field.name]}
                    onChange={handleChange(field.name)}
                    onBlur={handleBlur(field.name)}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    error={Boolean(fieldError)}
                    aria-describedby={fieldError ? `${field.name}-error` : undefined}
                    inputMode={field.name === "phone" ? "numeric" : undefined}
                  />
                </Field>
              </div>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-col-reverse gap-3 pb-8 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={handleReset}
          disabled={isSubmitting}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
