import { services } from "@/content/services";

export const limits = { name: 80, email: 120, message: 3000, minMessage: 10 } as const;

export type ContactData = { name: string; email: string; service: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactData, string>>;

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export function serviceName(id: string) {
  return services.find((s) => s.id === id)?.name ?? "Not sure yet";
}

/** Shared by the browser form and the API route so the rules cannot drift apart. */
export function validateContact(input: Record<string, unknown>) {
  const data: ContactData = {
    name: text(input.name),
    email: text(input.email),
    service: services.some((s) => s.id === input.service) ? String(input.service) : "",
    message: text(input.message),
  };
  const errors: ContactErrors = {};

  if (!data.name) errors.name = "Enter your name.";
  else if (data.name.length > limits.name) errors.name = `Use ${limits.name} characters or fewer.`;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > limits.email)
    errors.email = "Enter an email address like name@company.com.";

  if (data.message.length < limits.minMessage)
    errors.message = `Describe the project in at least ${limits.minMessage} characters.`;
  else if (data.message.length > limits.message)
    errors.message = `Use ${limits.message} characters or fewer.`;

  return { data, errors, valid: Object.keys(errors).length === 0 };
}
