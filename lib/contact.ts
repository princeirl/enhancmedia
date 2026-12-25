/**
 * Inquiry validation, shared by the browser form and the Worker that receives it.
 * The Worker always re-validates: the browser check is for the visitor's convenience only.
 * Kept free of imports so both runtimes can use it.
 */

export type ContactInput = { name: string; phone: string; email: string; message: string; consent: boolean };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const limits = { name: 120, phone: 24, email: 254, message: 5000 } as const;
const emailRe = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const phoneRe = /^\+?[0-9()\s.-]{8,24}$/;

const clean = (v: unknown) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim() : "";

export function validateContact(raw: Record<string, unknown>):
  | { ok: true; data: ContactInput }
  | { ok: false; errors: ContactErrors } {
  const v: ContactInput = {
    name: clean(raw.name),
    phone: clean(raw.phone),
    email: clean(raw.email).toLowerCase(),
    message: clean(raw.message),
    consent: raw.consent === true || raw.consent === "on" || raw.consent === "true",
  };
  const e: ContactErrors = {};

  if (!v.name) e.name = "Please enter your name.";
  if (!v.phone) e.phone = "Please enter your number so we can call or message you.";
  else if (!phoneRe.test(v.phone) || v.phone.replace(/\D/g, "").length < 8) e.phone = "Please check this number.";
  if (v.email && !emailRe.test(v.email)) e.email = "Please check this email address, or leave it empty.";
  if (!v.message) e.message = "Please tell us in a few words what you need.";
  for (const k of ["name", "phone", "email", "message"] as const)
    if (v[k].length > limits[k]) e[k] = `Please keep this under ${limits[k]} characters.`;
  if (!v.consent) e.consent = "Please tick this so we may reply to you.";

  return Object.keys(e).length ? { ok: false, errors: e } : { ok: true, data: v };
}
