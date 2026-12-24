"use server";

import { headers } from "next/headers";
import { services, site } from "@/lib/data";
import { sendMail } from "@/lib/mailer";


type Field = "name" | "email" | "phone" | "service" | "message";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<Field, string>>;
  /** Sent back on failure so nothing the visitor typed is lost. */
  values?: Record<Field, string>;
  attempt: number;
};

// Best-effort limit per server instance: 5 messages per address every 10 minutes.
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const recent = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= LIMIT) return true;
  recent.set(ip, [...times, now]);
  return false;
}

export async function sendEnquiry(prev: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = prev.attempt + 1;
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const oneLine = (key: string) => read(key).replace(/\s+/g, " ");

  // Hidden field that people never see. Bots that fill it get a normal-looking reply.
  if (read("company_website")) return { status: "sent", attempt };

  const values: Record<Field, string> = {
    name: oneLine("name"),
    email: oneLine("email"),
    phone: oneLine("phone"),
    service: oneLine("service"),
    message: read("message"),
  };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Enter your name.";
  else if (values.name.length > 100) errors.name = "Use 100 characters or fewer.";
  if (values.email.length > 254 || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(values.email)) {
    errors.email = "Enter an email address like name@example.com.";
  }
  if (values.phone.length > 40) errors.phone = "Use 40 characters or fewer.";
  if (!values.message) errors.message = "Tell us a little about the project.";
  else if (values.message.length > 5000) errors.message = "Use 5,000 characters or fewer.";
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Check the highlighted fields and try again.", errors, values, attempt };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: `You’ve sent several messages already. Wait a few minutes, or write to ${site.email}.`,
      values,
      attempt,
    };
  }

  const service = services.some((s) => s.title === values.service) ? values.service : "Something else";

  try {
    await sendMail({
      subject: `Website enquiry: ${service}, from ${values.name}`,
      replyTo: values.email,
      text: [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone || "Not given"}`,
        `Service: ${service}`,
        "",
        values.message,
      ].join("\n"),
    });
    return { status: "sent", attempt };
  } catch (error) {
    console.error("Contact form email failed:", error instanceof Error ? `${error.name}: ${error.message}` : error);
    return {
      status: "error",
      message: `Your message wasn’t sent because of a problem on our side. Please write to ${site.email} instead.`,
      values,
      attempt,
    };
  }
}
