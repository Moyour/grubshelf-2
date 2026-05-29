import { readFileSync } from "fs";
import { join } from "path";

export const WELCOME_EMAIL_SUBJECT = "The list is still on your fridge";
export const WELCOME_EMAIL_RELATIVE_PATH = "emails/sample-first-issue.html";
export const BUTTONDOWN_API_BASE = "https://api.buttondown.com/v1";

export type ButtondownEmailFilters = {
  predicate: "and";
  filters: Array<{ field: string; operator: string; value: string }>;
  groups: [];
};

export function buildWelcomeEmailFilters(
  welcomeToken: string,
): ButtondownEmailFilters {
  return {
    predicate: "and",
    filters: [
      {
        field: "subscriber.metadata.welcome_token",
        operator: "equals",
        value: welcomeToken,
      },
    ],
    groups: [],
  };
}

export function shouldSendWelcomeEmail(
  status: number,
  alreadySubscribed: boolean,
): boolean {
  return status === 201 && !alreadySubscribed;
}

export function buildSubscriberPayload(
  email: string,
  welcomeToken: string,
  ipAddress?: string,
) {
  return {
    email_address: email,
    type: "regular" as const,
    metadata: { welcome_token: welcomeToken },
    ...(ipAddress ? { ip_address: ipAddress } : {}),
  };
}

let cachedWelcomeHtml: string | null = null;

export function loadWelcomeEmailHtml(
  readFile: (path: string, encoding: "utf8") => string = readFileSync,
  cwd: string = process.cwd(),
): string {
  if (cachedWelcomeHtml) return cachedWelcomeHtml;

  const path = join(cwd, WELCOME_EMAIL_RELATIVE_PATH);
  cachedWelcomeHtml = readFile(path, "utf8");
  return cachedWelcomeHtml;
}

export function resetWelcomeEmailHtmlCache(): void {
  cachedWelcomeHtml = null;
}

export async function sendWelcomeEmail(
  apiKey: string,
  welcomeToken: string,
  html: string,
): Promise<boolean> {
  const res = await fetch(`${BUTTONDOWN_API_BASE}/emails`, {
    method: "POST",
    headers: {
      Authorization: `Token ${apiKey}`,
      "Content-Type": "application/json",
      "X-Buttondown-Live-Dangerously": "true",
    },
    body: JSON.stringify({
      subject: WELCOME_EMAIL_SUBJECT,
      body: html,
      status: "about_to_send",
      filters: buildWelcomeEmailFilters(welcomeToken),
    }),
  });

  return res.ok;
}
