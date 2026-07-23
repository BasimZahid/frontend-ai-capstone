import { z } from "zod";

export const settingsSchema = z
  .object({
    fullName: z.string().trim().min(1, "Full name is required"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Enter a valid email address"),
    phone: z
      .string()
      .trim()
      .min(1, "Phone number is required")
      .regex(/^\d+$/, "Phone number must contain only digits"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const defaultSettingsValues: SettingsFormValues = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

export type SettingsFormErrors = Partial<Record<keyof SettingsFormValues, string>>;

export function validateSettingsForm(values: SettingsFormValues): {
  success: boolean;
  errors: SettingsFormErrors;
  data?: SettingsFormValues;
} {
  const result = settingsSchema.safeParse(values);

  if (result.success) {
    return { success: true, errors: {}, data: result.data };
  }

  const errors: SettingsFormErrors = {};

  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof SettingsFormValues;
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }

  return { success: false, errors };
}
