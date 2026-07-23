import { describe, expect, it } from "vitest";
import {
  defaultSettingsValues,
  settingsSchema,
  validateSettingsForm,
} from "./settings-schema";

const validValues = {
  fullName: "Jane Doe",
  email: "jane@example.com",
  phone: "1234567890",
  password: "password123",
  confirmPassword: "password123",
};

describe("settingsSchema", () => {
  it("accepts valid form values", () => {
    const result = settingsSchema.safeParse(validValues);
    expect(result.success).toBe(true);
  });

  it("rejects empty full name", () => {
    const result = settingsSchema.safeParse({ ...validValues, fullName: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.message === "Full name is required")).toBe(
        true,
      );
    }
  });

  it("rejects whitespace-only full name", () => {
    const result = settingsSchema.safeParse({ ...validValues, fullName: "   " });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = settingsSchema.safeParse({ ...validValues, email: "not-an-email" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.issues.some((issue) => issue.message === "Enter a valid email address"),
      ).toBe(true);
    }
  });

  it("rejects phone numbers with non-digit characters", () => {
    const result = settingsSchema.safeParse({ ...validValues, phone: "123-456-7890" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.issues.some(
          (issue) => issue.message === "Phone number must contain only digits",
        ),
      ).toBe(true);
    }
  });

  it("rejects passwords shorter than 8 characters", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      password: "short",
      confirmPassword: "short",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.issues.some(
          (issue) => issue.message === "Password must be at least 8 characters",
        ),
      ).toBe(true);
    }
  });

  it("rejects mismatched confirm password", () => {
    const result = settingsSchema.safeParse({
      ...validValues,
      confirmPassword: "differentpassword",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.message === "Passwords do not match")).toBe(
        true,
      );
    }
  });
});

describe("validateSettingsForm", () => {
  it("returns parsed data when validation succeeds", () => {
    const result = validateSettingsForm(validValues);
    expect(result.success).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.data).toEqual(validValues);
  });

  it("returns field errors when validation fails", () => {
    const result = validateSettingsForm(defaultSettingsValues);
    expect(result.success).toBe(false);
    expect(result.errors.fullName).toBe("Full name is required");
    expect(result.errors.email).toBe("Email is required");
    expect(result.errors.phone).toBe("Phone number is required");
    expect(result.errors.password).toBe("Password must be at least 8 characters");
    expect(result.errors.confirmPassword).toBe("Please confirm your password");
  });

  it("returns only the first error per field", () => {
    const result = validateSettingsForm({
      fullName: "",
      email: "bad-email",
      phone: "abc",
      password: "123",
      confirmPassword: "456",
    });
    expect(result.success).toBe(false);
    expect(Object.keys(result.errors)).toHaveLength(5);
  });
});
