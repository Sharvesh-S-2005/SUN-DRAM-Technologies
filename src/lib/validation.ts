export type ContactFormValues = {
  name: string;
  email: string;
  organisation: string;
  description: string;
  phone: string;
  company_website: string;
};

export type ContactFormErrors = Partial<Record<keyof Omit<ContactFormValues, "company_website">, string>>;

export function normalizePhone(phone: string): string {
  return phone.replace(/[\s-]/g, "");
}

export function validateName(name: string): string | undefined {
  if (!name) return "Please tell us your name.";
  if (name.length < 2 || name.length > 80) return "Name must be between 2 and 80 characters.";
  return undefined;
}

export function validateEmail(email: string): string | undefined {
  if (!email) return "An email address is required so we can reply.";
  if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  return undefined;
}

export function validateOrganisation(organisation: string): string | undefined {
  if (!organisation) return "Please name your college or organisation.";
  if (organisation.length < 2 || organisation.length > 120) return "Organisation must be between 2 and 120 characters.";
  return undefined;
}

export function validatePhone(phone: string): string | undefined {
  if (!phone) return undefined; // optional
  const normalized = normalizePhone(phone);
  if (!/^\+?\d{10,15}$/.test(normalized)) {
    return "Enter a valid phone number (10-15 digits), or leave it empty.";
  }
  return undefined;
}

export function validateDescription(description: string): string | undefined {
  if (!description) return "Please describe what you would like to ask or plan.";
  if (description.length < 10 || description.length > 1000) {
    return "This must be between 10 and 1000 characters.";
  }
  return undefined;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const nameError = validateName(values.name);
  if (nameError) errors.name = nameError;

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const organisationError = validateOrganisation(values.organisation);
  if (organisationError) errors.organisation = organisationError;

  const descriptionError = validateDescription(values.description);
  if (descriptionError) errors.description = descriptionError;

  const phoneError = validatePhone(values.phone);
  if (phoneError) errors.phone = phoneError;

  return errors;
}
